package router

import (
	"net/http"
	"runtime/debug"

	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
	"go.uber.org/zap"

	"shells/internal/demo"
	"shells/middleware"
)

// New builds the Gin engine: middleware chain, health/swagger routes, and
// module handlers.
func (d *dependencies) New() *gin.Engine {
	r := gin.New()

	middlewareChain := []gin.HandlerFunc{
		gin.CustomRecoveryWithWriter(nil, func(c *gin.Context, _ any) {
			path := c.FullPath()
			if path == "" {
				path = "<unmatched>"
			}
			fields := []zap.Field{
				zap.String("stack", string(debug.Stack())),
				zap.String("method", c.Request.Method),
				zap.String("path", path),
			}
			if requestID := middleware.GetRequestID(c.Request.Context()); requestID != "" {
				fields = append(fields, zap.String("request_id", requestID))
			}
			d.logger.Error("panic recovered", fields...)
			c.AbortWithStatus(http.StatusInternalServerError)
		}),
		middleware.RequestID,
	}
	if d.requestBodyLimit != nil {
		middlewareChain = append(middlewareChain, d.requestBodyLimit)
	}
	if d.requestLog != nil {
		middlewareChain = append(middlewareChain, d.requestLog)
	}
	r.Use(middlewareChain...)

	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"status": "ok"})
	})
	if d.readiness != nil {
		r.GET("/ready", d.readiness)
	}
	r.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))
	r.POST("/example", d.example)

	if d.demoEnabled {
		api := r.Group("/api/v1")
		for _, name := range []string{
			"me", "account", "transactions", "pockets",
			"beneficiaries", "funding-sources", "cards", "notifications",
		} {
			api.GET("/"+name, gin.WrapF(demo.Get(name)))
		}
	}

	return r
}
