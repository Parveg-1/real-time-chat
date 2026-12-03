import toast from "react-hot-toast";
import {
  Bell,
  Check,
  Monitor,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
} from "lucide-react";

import AccountLayout from "../components/layout/AccountLayout";
import Button from "../components/common/Button";
import ToggleSwitch from "../components/settings/ToggleSwitch";
import {
  THEME_OPTIONS,
  useSettingsStore,
} from "../store/settingsStore";

// Icons shown on the three theme cards.
const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

// A titled card group on the settings page.
function SettingsSection({ icon: Icon, title, description, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Icon size={18} />
        </span>

        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

function Settings() {
  // Read each preference and the actions that change it.
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const messageNotifications = useSettingsStore(
    (state) => state.messageNotifications
  );
  const groupNotifications = useSettingsStore(
    (state) => state.groupNotifications
  );
  const showReadReceipts = useSettingsStore(
    (state) => state.showReadReceipts
  );
  const showOnlineStatus = useSettingsStore(
    (state) => state.showOnlineStatus
  );
  const updateSetting = useSettingsStore((state) => state.updateSetting);
  const resetSettings = useSettingsStore((state) => state.resetSettings);

  function handleReset() {
    resetSettings();
    toast.success("Settings reset to defaults.");
  }

  return (
    <AccountLayout
      title="Settings"
      subtitle="Control the appearance, notifications, and privacy of your demo account."
    >
      <div className="space-y-5">
        {/* Theme */}
        <SettingsSection
          icon={Sun}
          title="Appearance"
          description="Choose how PulseChat looks. System follows your device setting."
        >
          <div className="grid gap-2.5 sm:grid-cols-3">
            {THEME_OPTIONS.map((option) => {
              const Icon = themeIcons[option.id];
              const isActive = theme === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTheme(option.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-xl border p-3 text-left transition ${
                    isActive
                      ? "border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500 dark:border-indigo-400/60 dark:bg-indigo-500/10 dark:ring-indigo-400/50"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon
                    size={19}
                    className={
                      isActive
                        ? "text-indigo-600 dark:text-indigo-300"
                        : "text-slate-500 dark:text-slate-400"
                    }
                  />

                  <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                    {option.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {option.description}
                  </p>

                  {isActive && (
                    <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-indigo-600 text-white dark:bg-indigo-500">
                      <Check size={12} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection
          icon={Bell}
          title="Notifications"
          description="Decide which activity should appear on the notification bell."
        >
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <ToggleSwitch
              label="Message notifications"
              description="Create a bell notification when a message arrives in another chat."
              checked={messageNotifications}
              onChange={(value) =>
                updateSetting("messageNotifications", value)
              }
            />

            <ToggleSwitch
              label="Group notifications"
              description="Include group activity when message notifications are enabled."
              checked={groupNotifications}
              disabled={!messageNotifications}
              onChange={(value) =>
                updateSetting("groupNotifications", value)
              }
            />
          </div>

          <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
            Muted conversations never create notifications, even when these
            switches are on.
          </p>
        </SettingsSection>

        {/* Privacy */}
        <SettingsSection
          icon={ShieldCheck}
          title="Privacy"
          description="These demo preferences change what is shown in this browser."
        >
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <ToggleSwitch
              label="Show online status"
              description="Display the green status dot on your avatar."
              checked={showOnlineStatus}
              onChange={(value) =>
                updateSetting("showOnlineStatus", value)
              }
            />

            <ToggleSwitch
              label="Show read receipts"
              description="Show sent, delivered, and read ticks on your own messages."
              checked={showReadReceipts}
              onChange={(value) =>
                updateSetting("showReadReceipts", value)
              }
            />
          </div>
        </SettingsSection>

        {/* Reset */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Reset preferences
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Restore the default appearance and turn all demo preferences
                back on.
              </p>
            </div>

            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw size={15} />
              Reset settings
            </Button>
          </div>
        </section>

        <p className="px-1 text-center text-[11px] text-slate-400 dark:text-slate-500">
          Settings are stored in localStorage for this frontend demo.
        </p>
      </div>
    </AccountLayout>
  );
}

export default Settings;
