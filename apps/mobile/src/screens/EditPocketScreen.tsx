import React, { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "@/navigation/types";

import { colors } from "../theme/colors";
import { IconChevronLeft, IconPocket } from "../components/icons";
import Button from "../components/Button";
import { getPocket, updatePocket } from "@/data";
import { useInvalidateData } from "@/data/queries";
import { formatDateInput, parseDateInput } from "@/utils/dateInput";
import { t } from "@/i18n";

type Props = NativeStackScreenProps<RootStackParamList, "EditPocket">;

function formatRupiahInput(digits: string) {
  const n = digits === "" ? 0 : parseInt(digits, 10);
  return n > 0 ? n.toLocaleString("id-ID") : "";
}

// Real destination behind PocketDetail's pencil icon — mirrors
// CreatePocketScreen's form (name + goal), pre-filled from the existing
// pocket instead of starting blank, and calls updatePocket() instead of
// addPocket() on submit. Deliberately can't edit savedMinor here — that
// only ever changes through Add Money/Withdraw (adjustPocketBalance), never
// a direct field edit, so a rename can't silently wipe out a real balance.
//
// Also owns turning auto-save on/off (a weekly recurring amount) — this is
// the one field on Pocket where 0/empty has a real meaning ("off"), unlike
// name/goal which are always required, so it's validated separately from
// `isValid` rather than blocking Save if it's blank.
export default function EditPocketScreen({ navigation, route }: Props) {
  const selected = getPocket(route.params.pocketId);
  if (!selected) return <Button label="Go back" onPress={() => navigation.goBack()} />;
  const pocket = selected;
  return <PocketEditor key={pocket.id} navigation={navigation} pocket={pocket} />;
}

function PocketEditor({ navigation, pocket }: Pick<Props, "navigation"> & { pocket: NonNullable<ReturnType<typeof getPocket>> }) {
  const [name, setName] = useState(pocket.name);
  const [goalDigits, setGoalDigits] = useState(String(Math.floor(pocket.targetMinor / 100)));
  const [autoSaveDigits, setAutoSaveDigits] = useState(
    pocket.autoSaveMinor ? String(Math.floor(pocket.autoSaveMinor / 100)) : ""
  );
  const [targetDateText, setTargetDateText] = useState(pocket.targetDate ? formatDateInput(pocket.targetDate) : "");
  const invalidate = useInvalidateData();

  const goalRupiah = goalDigits === "" ? 0 : parseInt(goalDigits, 10);
  const autoSaveRupiah = autoSaveDigits === "" ? 0 : parseInt(autoSaveDigits, 10);
  // Same validation as CreatePocketScreen: blank is fine (clears/skips a
  // target date), anything typed has to be a real future date. Unlike
  // Create, a date already in the past can legitimately exist here (a
  // pocket whose deadline came and went while underfunded — the "overdue"
  // pace state) — that's only a validation error for a *newly typed* value,
  // not for whatever was already saved before this screen opened.
  const targetDateMinor = targetDateText.trim() === "" ? undefined : parseDateInput(targetDateText);
  const targetDateChanged = targetDateText.trim() !== (pocket.targetDate ? formatDateInput(pocket.targetDate) : "");
  const targetDateError = targetDateText.trim() !== "" && targetDateMinor === undefined;
  const isValid = name.trim().length > 1 && goalRupiah > 0 && !targetDateError;

  function handleGoalChange(text: string) {
    setGoalDigits(text.replace(/\D/g, "").slice(0, 12));
  }
  function handleAutoSaveChange(text: string) {
    setAutoSaveDigits(text.replace(/\D/g, "").slice(0, 12));
  }

  function handleSave() {
    if (!isValid) return;
    updatePocket(pocket.id, {
      name: name.trim(),
      targetMinor: goalRupiah * 100,
      autoSaveMinor: autoSaveRupiah * 100,
      // updatePocket's targetDate: undefined means "leave it alone"; null
      // means "clear it" (see mockPockets.ts) — only send a value at all
      // when this field actually changed, and send null specifically when
      // it was cleared out rather than left blank from the start.
      ...(targetDateChanged ? { targetDate: targetDateMinor ?? null } : {}),
    });
    invalidate();
    navigation.goBack();
  }

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "bottom"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="px-6 pb-2 pt-5">
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityLabel={t("common.goBack")}
            accessibilityRole="button"
            className="h-11 w-11 items-center justify-center rounded-2xl bg-slate-100"
          >
            <IconChevronLeft size={20} color={colors.neutral700} />
          </Pressable>
        </View>

        <View className="items-center px-6 pt-2" style={{ gap: 8 }}>
          <View className="h-14 w-14 items-center justify-center rounded-full bg-brand-50">
            {/* size 22, not 24 — matches every other IconPocket in an h-14
                w-14 badge per docs/conventions.md's icon-to-badge sizing note. */}
            <IconPocket size={22} color={colors.brand700} />
          </View>
          <Text className="text-2xl font-semibold text-slate-900">{t("editPocket.title")}</Text>
          <Text className="text-center text-body text-slate-500">
            {t("editPocket.subtitle")}
          </Text>
        </View>

        <View className="px-6 pt-8" style={{ gap: 16 }}>
          <View style={{ gap: 6 }}>
            <Text className="text-label font-semibold text-slate-700">{t("editPocket.pocketName")}</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder={t("editPocket.namePlaceholder")}
              placeholderTextColor={colors.neutral500}
              maxLength={40}
              className="rounded-xl border border-slate-200 px-4 py-3.5 text-label text-slate-900"
            />
          </View>
          <View style={{ gap: 6 }}>
            <Text className="text-label font-semibold text-slate-700">{t("editPocket.goalAmount")}</Text>
            <View className="flex-row items-center rounded-xl border border-slate-200 px-4 py-3.5">
              <Text className="text-label font-medium text-slate-400">Rp</Text>
              <TextInput
                value={formatRupiahInput(goalDigits)}
                onChangeText={handleGoalChange}
                placeholder="0"
                placeholderTextColor={colors.neutral500}
                keyboardType="number-pad"
                className="ml-2 flex-1 text-label text-slate-900"
              />
            </View>
          </View>
          <View style={{ gap: 6 }}>
            <Text className="text-label font-semibold text-slate-700">{t("editPocket.weeklyAutoSave")}</Text>
            <View className="flex-row items-center rounded-xl border border-slate-200 px-4 py-3.5">
              <Text className="text-label font-medium text-slate-400">Rp</Text>
              <TextInput
                value={formatRupiahInput(autoSaveDigits)}
                onChangeText={handleAutoSaveChange}
                placeholder={t("editPocket.autoSaveOff")}
                placeholderTextColor={colors.neutral500}
                keyboardType="number-pad"
                className="ml-2 flex-1 text-label text-slate-900"
              />
            </View>
            <Text className="text-caption text-slate-500">
              {t("editPocket.autoSaveHint")}
            </Text>
          </View>
          <View style={{ gap: 6 }}>
            <Text className="text-label font-semibold text-slate-700">{t("editPocket.targetDate")}</Text>
            <TextInput
              value={targetDateText}
              onChangeText={setTargetDateText}
              placeholder={t("editPocket.targetDatePlaceholder")}
              placeholderTextColor={colors.neutral500}
              maxLength={10}
              className="rounded-xl border border-slate-200 px-4 py-3.5 text-label text-slate-900"
            />
            {targetDateError ? (
              <Text className="text-caption font-medium text-red-600">
                {t("editPocket.targetDateError")}
              </Text>
            ) : (
              <Text className="text-caption text-slate-500">
                {t("editPocket.targetDateHint")}
              </Text>
            )}
          </View>
        </View>
      </ScrollView>

      <View className="px-6 pb-4 pt-2">
        <Button label={t("editPocket.saveChanges")} variant="primary" disabled={!isValid} onPress={handleSave} />
      </View>
    </SafeAreaView>
  );
}
