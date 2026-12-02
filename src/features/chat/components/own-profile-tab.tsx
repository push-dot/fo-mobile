import { ProfileTab } from '@/features/my'
import { useExportMyProfile } from '../hooks'

const OwnProfileTab = () => {
  const { exporting, onExport } = useExportMyProfile()
  return <ProfileTab share={false} exporting={exporting} onExport={onExport} />
}

export default OwnProfileTab
