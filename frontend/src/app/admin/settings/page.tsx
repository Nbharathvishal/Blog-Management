'use client';

import { useState } from 'react';

type SectionKey =
  | 'profile'
  | 'general'
  | 'blog'
  | 'media'
  | 'security'
  | 'notifications';

const sections: Array<{ key: SectionKey; label: string; desc: string }> = [
  { key: 'profile', label: '1. Profile Settings', desc: 'Admin name, email, profile image' },
  { key: 'general', label: '2. General Settings', desc: 'Website name, logo, description' },
  { key: 'blog', label: '3. Blog Settings', desc: 'Publish behavior, date format, posts per page' },
  { key: 'media', label: '4. Media Settings', desc: 'Allowed formats, max upload size' },
  { key: 'security', label: '5. Security Settings', desc: 'Change password, active sessions' },
  { key: 'notifications', label: '6. Notification Settings', desc: 'Blog creation, update & delete alerts' },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<SectionKey>('profile');
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  // 1. Profile
  const [adminName, setAdminName] = useState('Admin');
  const [adminEmail, setAdminEmail] = useState('admin@bloghub.local');

  // 2. General
  const [siteName, setSiteName] = useState('BlogHub');
  const [siteDesc, setSiteDesc] = useState(
    'Discover curated articles on lifestyle, technology, travel, and everyday tips.'
  );

  // 3. Blog
  const [postsPerPage, setPostsPerPage] = useState('12');
  const [dateFormat, setDateFormat] = useState('YYYY-MM-DD');
  const [autoPublish, setAutoPublish] = useState(true);

  // 4. Media
  const [maxSizeMb, setMaxSizeMb] = useState('5');
  const [allowedFormats, setAllowedFormats] = useState('JPEG, PNG, WebP');

  // 5. Security
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // 6. Notifications
  const [notifyCreate, setNotifyCreate] = useState(true);
  const [notifyUpdate, setNotifyUpdate] = useState(true);
  const [notifyDelete, setNotifyDelete] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const current = sections.find((s) => s.key === activeTab)?.label || 'Settings';
    setSavedMessage(`${current} saved successfully.`);
    setTimeout(() => setSavedMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-primary sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted">
          Configure your profile, site preferences, media rules, and security.
        </p>
      </div>

      {savedMessage && (
        <div
          role="status"
          className="fixed right-5 top-5 z-50 rounded-xl border border-success/30 bg-white px-4 py-3 text-sm font-semibold text-success shadow-lg"
        >
          {savedMessage}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Settings Navigation */}
        <div className="space-y-1.5 lg:col-span-4">
          {sections.map((sec) => (
            <button
              key={sec.key}
              type="button"
              onClick={() => setActiveTab(sec.key)}
              className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                activeTab === sec.key
                  ? 'border-secondary bg-secondary/10 text-primary shadow-sm'
                  : 'border-border bg-surface text-ink hover:bg-slate-50'
              }`}
            >
              <p className="text-sm font-bold">{sec.label}</p>
              <p className="mt-0.5 text-xs text-muted">{sec.desc}</p>
            </button>
          ))}
        </div>

        {/* Settings Form */}
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-2xl border border-border bg-surface p-6 shadow-sm lg:col-span-8"
        >
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-primary">Profile Settings</h2>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  Admin Name
                </label>
                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  Admin Email
                </label>
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'general' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-primary">General Settings</h2>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  Website Name
                </label>
                <input
                  type="text"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  Website Description
                </label>
                <textarea
                  rows={3}
                  value={siteDesc}
                  onChange={(e) => setSiteDesc(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-primary">Blog Settings</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-ink">
                    Posts Per Page
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={postsPerPage}
                    onChange={(e) => setPostsPerPage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink">
                    Date Format
                  </label>
                  <select
                    value={dateFormat}
                    onChange={(e) => setDateFormat(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                  >
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    <option value="MMM DD, YYYY">MMM DD, YYYY</option>
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  </select>
                </div>
              </div>
              <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
                <input
                  type="checkbox"
                  checked={autoPublish}
                  onChange={(e) => setAutoPublish(e.target.checked)}
                  className="h-4 w-4 rounded border-border text-secondary"
                />
                Publish posts immediately on creation
              </label>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-primary">Media Settings</h2>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  Allowed Image Formats
                </label>
                <input
                  type="text"
                  value={allowedFormats}
                  onChange={(e) => setAllowedFormats(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  Maximum Upload Size (MB)
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={maxSizeMb}
                  onChange={(e) => setMaxSizeMb(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none sm:max-w-xs"
                />
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-primary">
                Security Settings
              </h2>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  Current Password
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-border px-3.5 py-2.5 text-sm focus:border-secondary focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-primary">
                Notification Settings
              </h2>
              <div className="space-y-3">
                <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={notifyCreate}
                    onChange={(e) => setNotifyCreate(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-secondary"
                  />
                  Show notification when a blog is created
                </label>
                <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={notifyUpdate}
                    onChange={(e) => setNotifyUpdate(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-secondary"
                  />
                  Show notification when a blog is updated
                </label>
                <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={notifyDelete}
                    onChange={(e) => setNotifyDelete(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-secondary"
                  />
                  Show notification when a blog is deleted
                </label>
              </div>
            </div>
          )}

          <div className="border-t border-border pt-4">
            <button
              type="submit"
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
