import { router } from 'expo-router'
import { showToast } from '@/shared/stores/toast-store'
import { displayName } from '@/shared/utils'
import { useRenameSource, useSource } from '../api/hooks'
import { DOC_RENAME_COPY } from '../constants'
import { renamedFileName } from '../utils'
import RenameSheet from './rename-sheet'
import type { SourceRenameSheetProps } from '../types'

const SourceRenameSheet = ({ id }: SourceRenameSheetProps) => {
  const upload = useSource(id).data
  const rename = useRenameSource(id)
  return (
    <RenameSheet
      title={DOC_RENAME_COPY.fileTitle}
      current={upload ? displayName(upload.fileName) : undefined}
      pending={rename.isPending}
      onRename={(next) =>
        upload &&
        rename.mutate(renamedFileName(next, upload.fileName), {
          onSuccess: () => router.back(),
          onError: () => showToast({ message: DOC_RENAME_COPY.failed, alert: true }),
        })
      }
    />
  )
}

export default SourceRenameSheet
