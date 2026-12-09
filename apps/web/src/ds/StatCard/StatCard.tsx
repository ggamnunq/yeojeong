import { clsx } from 'clsx'
import type { HTMLAttributes, ReactNode } from 'react'
import { formatKrw } from '../format'
import { Icon } from '../Icon/Icon'
import type { IconName } from '../Icon/icons'

// Figma StatCard(24:8452) · Type=Default/Brand × Size=L/M + Type=Hero, Size=L(v1.5). 현황 탭 요약 숫자.
// Hero(보라 면)는 화면당 하나 — "내가 낼 금액"에만. 폭은 부모가 정한다(L = 한 줄 350, M = 두 열 167).
export type StatCardType = 'default' | 'brand' | 'hero'
export type StatCardSize = 'l' | 'm'

export type StatCardProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  type?: StatCardType
  size?: StatCardSize
  /** Figma label: "총지출" */
  label: ReactNode
  /** 원화 금액 */
  amount: number
  /** Figma sub: "공동 ₩1,026,000 · 내 개인 ₩258,000" */
  sub?: ReactNode
  /** Figma icon. 기본 Default = receipt, Brand = wallet */
  icon?: IconName
  children?: never
}

export function StatCard({ type = 'default', size = 'l', label, amount, sub, icon, className, ...rest }: StatCardProps) {
  const brand = type === 'brand'
  const hero = type === 'hero'
  const inverse = brand || hero
  const amountText = formatKrw(amount)
  // 영웅 금액이 13자(₩10억 이상)를 넘으면 한 단계 작게 — 좁은 폭(360)에서 오른쪽이 잘리지 않게
  const heroSize = amountText.length > 12 ? 'text-amount-l' : 'text-amount-xl'
  return (
    <div
      className={clsx(
        'flex flex-col rounded-xl',
        hero ? 'gap-1 bg-brand p-6 text-inverse' : 'gap-1.5 p-5',
        !hero && (brand ? 'bg-brand text-inverse' : 'bg-surface shadow-elevation-1'),
        className,
      )}
      {...rest}
    >
      <p className="flex items-center gap-1.5">
        {/* 아이콘 박스 20(spec §6: 카드 라벨 앞 = 20, 선 ≈ 1.25). DS17에서 18로 줄이던 덮어쓰기를 지웠다 */}
        {!hero && (
          <Icon
            name={icon ?? (brand ? 'wallet' : 'receipt')}
            size={20}
            className={clsx('shrink-0', brand ? 'text-icon-inverse' : 'text-icon-subtle')}
          />
        )}
        <span className={clsx('text-body-s-strong', inverse ? 'text-inverse' : 'text-secondary')}>{label}</span>
      </p>
      <p
        className={clsx(
          'font-amount whitespace-nowrap',
          hero ? heroSize : size === 'l' ? 'text-amount-l' : 'text-amount-m',
          inverse ? 'text-inverse' : 'text-amount-default',
        )}
      >
        {amountText}
      </p>
      {!hero && sub != null && <p className={clsx('text-caption', brand ? 'text-inverse opacity-80' : 'text-tertiary')}>{sub}</p>}
    </div>
  )
}
