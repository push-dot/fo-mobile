import { router } from 'expo-router'
import { showToast } from '@/shared/stores/toast-store'
import { useDocument, useRenameDocument } from '../api/hooks'
import { DOC_RENAME_COPY } from '../constants'
import RenameSheet from './rename-sheet'
import type { PushDocRenameSheetProps } from '../types'

const PushDocRenameSheet = ({ id }: PushDocRenameSheetProps) => {
  const doc = useDocument(id).data?.data
  const rename = useRenameDocument(doc)
  return (
    <RenameSheet
      title={DOC_RENAME_COPY.title}
      current={doc?.title}
      pending={rename.isPending}
      onRename={(next) =>
        rename.mutate(next, {
          onSuccess: () => router.back(),
          onError: () => showToast({ message: DOC_RENAME_COPY.failed, alert: true }),
        })
      }
    />
  )
}

export default PushDocRenameSheet
