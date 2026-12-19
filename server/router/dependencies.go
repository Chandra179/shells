package router

import (
	"github.com/gin-gonic/gin"
	"go.uber.org/zap"
)

type dependencies struct {
	demoEnabled      bool
	logger           *zap.Logger
	requestLog       gin.HandlerFunc
	requestBodyLimit gin.HandlerFunc
	readiness        gin.HandlerFunc
	example          gin.HandlerFunc
}

type DependenciesConfig struct {
	DemoEnabled      bool
	Logger           *zap.Logger
	RequestLog       gin.HandlerFunc
	RequestBodyLimit gin.HandlerFunc
	Readiness        gin.HandlerFunc
	Example          gin.HandlerFunc
}

func NewDependencies(deps *DependenciesConfig) *dependencies {
	return &dependencies{
		demoEnabled:      deps.DemoEnabled,
		logger:           deps.Logger,
		requestLog:       deps.RequestLog,
		requestBodyLimit: deps.RequestBodyLimit,
		readiness:        deps.Readiness,
		example:          deps.Example,
	}
}
