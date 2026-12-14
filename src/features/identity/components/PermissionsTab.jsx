import { groupPermissions } from '../mappers/identityMapper.js'
import { getPermissionGroupLabel } from '../constants/identityLabels.js'
import { useT } from '@/common/i18n/useT.js'

export default function PermissionsTab({ permissions, isLoading, error }) {
  const t = useT()

  if (isLoading) {
    return <p className="text-sm text-[#64748B]">{t('account.loadingPermissions')}</p>
  }

  if (error) {
    return (
      <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-sm text-[#B91C1C]">
        {error}
      </div>
    )
  }

  const groupedPermissions = groupPermissions(permissions.permissions ?? [])

  return (
    <div className="flex flex-col gap-2">
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <h2 className="mb-2 text-[14px] font-bold leading-5 text-[#0A192F]">{t('account.roles')}</h2>
        {permissions.roles?.length ? (
          <div className="flex flex-wrap gap-1.5">
            {permissions.roles.map((role) => (
              <span
                key={role}
                className="inline-flex rounded-full bg-[#ECFDF5] px-2 py-1 text-[11px] font-medium text-[#047857]"
              >
                {role}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#64748B]">{t('account.noRoles')}</p>
        )}
      </section>

      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
        <h2 className="mb-2 text-[14px] font-bold leading-5 text-[#0A192F]">
          {t('account.permissionsCount', { count: permissions.permissions?.length ?? 0 })}
        </h2>

        {groupedPermissions.length === 0 ? (
          <p className="text-sm text-[#64748B]">{t('account.noPermissions')}</p>
        ) : (
          <div className="grid grid-cols-1 gap-2 xl:grid-cols-2">
            {groupedPermissions.map((group) => (
              <div
                key={group.key}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2"
              >
                <h3 className="mb-1.5 text-[12px] font-bold text-[#0A192F]">
                  {getPermissionGroupLabel(group.key)}
                </h3>
                <ul className="flex flex-col gap-1">
                  {group.permissions.map((permission) => (
                    <li
                      key={permission}
                      className="rounded-md bg-white px-2 py-1 text-[11px] leading-4 text-[#475569]"
                      dir="ltr"
                    >
                      {permission}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
