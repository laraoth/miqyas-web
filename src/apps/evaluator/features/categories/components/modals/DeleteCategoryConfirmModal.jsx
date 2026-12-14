import Modal from '@/common/components/Modal/Modal.jsx'
import {
  CONFIRM_MODAL_CLASS_NAME,
  ModalFooter,
  ModalHeader,
  dangerButtonClassName,
  secondaryButtonClassName,
} from '../../../../../tenant-admin/features/users/components/modals/modalShared.jsx'
import { countSubcategories } from '../../constants/categoriesData.js'
import { TrashIcon } from '../icons.jsx'

export default function DeleteCategoryConfirmModal({
  isOpen,
  onClose,
  category,
  categories,
  onConfirm,
}) {
  const handleClose = () => {
    onClose()
  }

  const handleConfirm = () => {
    onConfirm?.(category)
    handleClose()
  }

  const subcategoryCount = category ? countSubcategories(categories, category.id) : 0

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      showCloseButton={false}
      size="sm"
      className={CONFIRM_MODAL_CLASS_NAME}
      contentClassName="!flex-none overflow-visible p-0"
    >
      <div dir="rtl" className="flex flex-col">
        <ModalHeader icon={TrashIcon} title="حذف الفئة" onClose={handleClose} />

        <div className="px-2.5 py-2">
          <p className="text-[13px] leading-5 text-[#64748B]">
            هل أنت متأكد من حذف هذه الفئة؟
            {subcategoryCount > 0
              ? ` سيتم أيضاً حذف ${subcategoryCount} فئة فرعية مرتبطة بها.`
              : ' لا يمكن التراجع عن هذا الإجراء.'}
          </p>
          {category?.name ? (
            <p className="mt-1 text-[13px] font-semibold leading-5 text-[#0A192F]">
              {category.name}
            </p>
          ) : null}
        </div>

        <ModalFooter>
          <button type="button" onClick={handleConfirm} className={dangerButtonClassName}>
            حذف الفئة
          </button>
          <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
            إلغاء
          </button>
        </ModalFooter>
      </div>
    </Modal>
  )
}
