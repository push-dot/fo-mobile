import { useLocalSearchParams } from 'expo-router'
import { isSearchTab } from '@/features/search'
import SearchScreen from '@/screens/search/search-screen'
import type { TabParams } from '@/shared/navigation/types'

const Search = () => {
  const { tab } = useLocalSearchParams<TabParams>()
  return <SearchScreen initialTab={isSearchTab(tab) ? tab : 'postings'} />
}

export default Search
