import { cn } from '@/common/utils/cn.js'
import SettingsNumberRow from './SettingsNumberRow.jsx'
import SettingsSection from './SettingsSection.jsx'
import SettingsToggleRow from './SettingsToggleRow.jsx'
import { ShieldCheckIcon } from './icons.jsx'

export default function SecurityPoliciesPanel({ settings, onChange, disabled = false, className }) {
  const update = (field) => (value) => {
    onChange({ ...settings, [field]: value })
  }

  const updateToggle = (field) => (value) => {
    onChange({ ...settings, [field]: value })
  }

  return (
    <article
      dir="rtl"
      className={cn(
        'overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white',
        'shadow-[0px_1px_2px_rgba(0,0,0,0.05)]',
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
        <span className="flex size-4 shrink-0 items-center justify-center rounded-lg bg-[rgba(20,184,166,0.1)] text-[#14B8A6]">
          <ShieldCheckIcon className="scale-90" />
        </span>
        <div className="flex flex-col items-start">
          <h2 className="text-[14px] font-bold leading-5 text-[#0A192F]">إعدادات سياسات الأمان</h2>
          <p className="text-[11px] leading-4 text-[#64748B]">
            تحكم في سياسات الوصول وحماية حسابات المستخدمين.
          </p>
        </div>
      </div>

      <SettingsSection
        title="سياسة كلمات المرور"
        description="تحديد متطلبات قوة كلمة المرور لجميع مستخدمي المؤسسة."
      >
        <SettingsNumberRow
          id="min-password-length"
          label="الحد الأدنى لطول كلمة المرور"
          description="يُطبّق على جميع كلمات المرور الجديدة وعند إعادة التعيين."
          value={settings.minPasswordLength}
          onChange={update('minPasswordLength')}
          min={8}
          max={32}
          suffix="حرف"
          disabled={disabled}
        />
        <SettingsToggleRow
          id="require-uppercase"
          label="إلزام الأحرف الكبيرة"
          description="يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل (A-Z)."
          checked={settings.requireUppercase}
          onChange={updateToggle('requireUppercase')}
          disabled={disabled}
        />
        <SettingsToggleRow
          id="require-lowercase"
          label="إلزام الأحرف الصغيرة"
          description="يجب أن تحتوي كلمة المرور على حرف صغير واحد على الأقل (a-z)."
          checked={settings.requireLowercase}
          onChange={updateToggle('requireLowercase')}
          disabled={disabled}
        />
        <SettingsToggleRow
          id="require-numbers"
          label="إلزام الأرقام"
          description="يجب أن تحتوي كلمة المرور على رقم واحد على الأقل."
          checked={settings.requireNumbers}
          onChange={updateToggle('requireNumbers')}
          disabled={disabled}
        />
        <SettingsToggleRow
          id="require-special"
          label="إلزام الرموز الخاصة"
          description="يجب أن تحتوي كلمة المرور على رمز خاص واحد على الأقل (!@#$%)."
          checked={settings.requireSpecialChars}
          onChange={updateToggle('requireSpecialChars')}
          disabled={disabled}
        />
      </SettingsSection>

      <SettingsSection
        title="التحقق متعدد العوامل MFA"
        description="تعزيز أمان الحسابات عبر طبقة تحقق إضافية."
      >
        <SettingsToggleRow
          id="mfa-all-users"
          label="تفعيل MFA لجميع المستخدمين"
          description="يُطلب من جميع المستخدمين تفعيل التحقق الثنائي عند تسجيل الدخول."
          checked={settings.mfaForAllUsers}
          onChange={updateToggle('mfaForAllUsers')}
          disabled={disabled}
        />
      </SettingsSection>

      <SettingsSection
        title="إدارة الجلسات"
        description="التحكم في مدة الجلسات النشطة وسلوك تسجيل الدخول المتزامن."
      >
        <SettingsNumberRow
          id="session-timeout"
          label="مدة انتهاء الجلسة Session Timeout"
          description="يتم تسجيل خروج المستخدم تلقائياً بعد فترة عدم النشاط."
          value={settings.sessionTimeoutMinutes}
          onChange={update('sessionTimeoutMinutes')}
          min={5}
          max={480}
          suffix="دقيقة"
          disabled={disabled}
        />
        <SettingsToggleRow
          id="concurrent-sessions"
          label="السماح بجلسات متعددة Concurrent Sessions"
          description="يسمح للمستخدم بتسجيل الدخول من أكثر من جهاز في الوقت نفسه."
          checked={settings.allowConcurrentSessions}
          onChange={updateToggle('allowConcurrentSessions')}
          disabled={disabled}
        />
      </SettingsSection>

      <SettingsSection
        title="سياسة تسجيل الدخول"
        description="حماية الحسابات من محاولات الدخول غير المصرّح بها."
        className="border-t border-[#E2E8F0]"
      >
        <SettingsNumberRow
          id="max-failed-attempts"
          label="الحد الأقصى لمحاولات تسجيل الدخول الفاشلة"
          description="عدد المحاولات قبل تفعيل قفل الحساب مؤقتاً."
          value={settings.maxFailedLoginAttempts}
          onChange={update('maxFailedLoginAttempts')}
          min={3}
          max={10}
          suffix="محاولات"
          disabled={disabled}
        />
        <SettingsNumberRow
          id="lockout-duration"
          label="مدة قفل الحساب بعد تجاوز المحاولات"
          description="المدة التي يبقى فيها الحساب مقفلاً قبل السماح بمحاولة جديدة."
          value={settings.lockoutDurationMinutes}
          onChange={update('lockoutDurationMinutes')}
          min={5}
          max={120}
          suffix="دقيقة"
          disabled={disabled}
        />
      </SettingsSection>
    </article>
  )
}
