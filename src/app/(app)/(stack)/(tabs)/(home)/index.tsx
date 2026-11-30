import HomeScreen from '@/screens/home/home-screen'
import { TabFade, useFocusedOnce } from '@/shared/navigation'

const Home = () =>
  useFocusedOnce() ? (
    <TabFade>
      <HomeScreen />
    </TabFade>
  ) : null

export default Home
