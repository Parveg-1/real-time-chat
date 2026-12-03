import { Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import {
  AtSign,
  Mail,
  MessageCircle,
  Save,
  Settings,
  UserRound,
  Users,
  UsersRound,
} from "lucide-react";

import AccountLayout from "../components/layout/AccountLayout";
import Avatar from "../components/common/Avatar";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useAuthStore } from "../store/authStore";
import { useChatStore } from "../store/chatStore";
import { useContactStore } from "../store/contactStore";
import { useSettingsStore } from "../store/settingsStore";

// A few demo avatars the user can pick without typing a URL.
const avatarPresets = [
  "https://i.pravatar.cc/150?img=47",
  "https://i.pravatar.cc/150?img=32",
  "https://i.pravatar.cc/150?img=44",
  "https://i.pravatar.cc/150?img=25",
  "https://i.pravatar.cc/150?img=49",
];

// Validation rules for the profile form.
const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(50, "Full name is too long."),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters.")
    .max(20, "Username is too long.")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores."
    ),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  avatar: z
    .string()
    .trim()
    .max(500, "Avatar URL is too long.")
    .refine(
      (value) => !value || /^https?:\/\/\S+$/i.test(value),
      "Enter a valid http(s) image URL."
    ),
  about: z
    .string()
    .trim()
    .max(160, "About must be 160 characters or fewer."),
});

// One small statistic card on the profile page.
function ProfileStat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
      <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
        <Icon size={13} />
        <span className="text-[10px] font-semibold uppercase tracking-wide">
          {label}
        </span>
      </div>
      <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}

function Profile() {
  // Account data and the action that saves profile changes.
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const showOnlineStatus = useSettingsStore(
    (state) => state.showOnlineStatus
  );

  // Live statistics from the existing stores.
  const sentMessages = useChatStore(
    (state) =>
      state.messages.filter((message) => message.senderId === user?.id).length
  );
  const groupCount = useChatStore(
    (state) =>
      state.chats.filter(
        (chat) =>
          chat.type === "group" && chat.participantIds.includes(user?.id)
      ).length
  );
  const contactCount = useContactStore((state) => state.contactIds.length);

  // React Hook Form handles validation and the submit state.
  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(profileSchema),
    mode: "onTouched",
    defaultValues: {
      name: user?.name ?? "",
      username: user?.username ?? "",
      email: user?.email ?? "",
      avatar: user?.avatar ?? "",
      about: user?.about ?? "",
    },
  });

  // useWatch keeps the preview in sync without calling watch() during render.
  const previewName = useWatch({ control, name: "name" });
  const previewUsername = useWatch({ control, name: "username" });
  const previewAvatar = useWatch({ control, name: "avatar" });
  const aboutValue = useWatch({ control, name: "about" }) ?? "";

  async function onSubmit(values) {
    // Simulate a quick save request, then update the shared auth store.
    await new Promise((resolve) => setTimeout(resolve, 500));

    updateProfile(values);
    reset(values);
    toast.success("Profile updated.");
  }

  return (
    <AccountLayout
      title="Your profile"
      subtitle="Update how you appear across PulseChat."
    >
      <div className="space-y-5">
        {/* Profile preview */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="h-24 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600" />

          <div className="px-5 pb-5">
            <div className="-mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="rounded-full ring-4 ring-white dark:ring-slate-900">
                  <Avatar
                    src={previewAvatar}
                    name={previewName}
                    size="xl"
                    online={Boolean(user?.online)}
                    showStatus={showOnlineStatus}
                  />
                </div>

                <div className="pb-1">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {previewName || "Your name"}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    @{previewUsername || "username"}
                  </p>
                </div>
              </div>

              <Link
                to="/settings"
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 sm:self-auto"
              >
                <Settings size={14} />
                Settings
              </Link>
            </div>

            <p className="mt-4 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {aboutValue.trim() || "No bio yet. Add a short description."}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <ProfileStat
                icon={MessageCircle}
                label="Messages sent"
                value={sentMessages}
              />
              <ProfileStat
                icon={UsersRound}
                label="Groups"
                value={groupCount}
              />
              <ProfileStat
                icon={Users}
                label="Contacts"
                value={contactCount}
              />
            </div>
          </div>
        </section>

        {/* Edit form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          noValidate
        >
          <div className="mb-4 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
              <UserRound size={17} />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Edit details
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Changes are saved in this browser.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Full name"
              type="text"
              placeholder="Ayesha Khan"
              error={errors.name?.message}
              {...register("name")}
            />

            <Input
              label="Username"
              type="text"
              placeholder="ayesha_k"
              icon={AtSign}
              error={errors.username?.message}
              {...register("username")}
            />
          </div>

          <div className="mt-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              icon={Mail}
              error={errors.email?.message}
              helperText="The demo login still uses demo@chat.com."
              {...register("email")}
            />
          </div>

          <div className="mt-4">
            <Input
              label="Avatar URL"
              type="url"
              placeholder="https://example.com/avatar.jpg"
              error={errors.avatar?.message}
              helperText="Paste an image URL or pick a demo avatar below."
              {...register("avatar")}
            />

            <div className="mt-2 flex flex-wrap items-center gap-2">
              {avatarPresets.map((preset) => {
                const isSelected = previewAvatar === preset;

                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() =>
                      setValue("avatar", preset, {
                        shouldDirty: true,
                        shouldValidate: true,
                      })
                    }
                    title="Use this avatar"
                    aria-label="Use this avatar"
                    aria-pressed={isSelected}
                    className={`rounded-full p-0.5 transition ${
                      isSelected
                        ? "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900"
                        : "hover:ring-2 hover:ring-slate-300 dark:hover:ring-slate-600"
                    }`}
                  >
                    <img
                      src={preset}
                      alt=""
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="profile-about"
              className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              About
            </label>
            <textarea
              id="profile-about"
              rows={4}
              maxLength={160}
              placeholder="Tell people a little about yourself."
              aria-invalid={errors.about ? "true" : "false"}
              aria-describedby={
                errors.about ? "profile-about-error" : undefined
              }
              className={`w-full resize-none rounded-lg border bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 ${
                errors.about
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600"
              }`}
              {...register("about")}
            />

            <div className="mt-1 flex items-start justify-between gap-3">
              <p
                id="profile-about-error"
                className="text-sm text-red-600 dark:text-red-400"
              >
                {errors.about?.message}
              </p>
              <p className="shrink-0 text-xs text-slate-400 dark:text-slate-500">
                {aboutValue.length}/160
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isDirty
                ? "You have unsaved changes."
                : "Your profile is up to date."}
            </p>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!isDirty || isSubmitting}
                onClick={() => reset()}
              >
                Discard
              </Button>

              <Button
                type="submit"
                size="sm"
                loading={isSubmitting}
                loadingText="Saving..."
              >
                <Save size={15} />
                Save changes
              </Button>
            </div>
          </div>
        </form>
      </div>
    </AccountLayout>
  );
}

export default Profile;
