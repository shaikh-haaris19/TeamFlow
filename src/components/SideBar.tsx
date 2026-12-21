import Image from 'next/image'
import Link from 'next/link'

import { Separator } from './ui/separator'

import Navigation from './Navigation'
import WorkSpaceSwitcher from './workspace/WorkSpaceSwitcher'
import WorkSpaceProjects from './workspace/workSpaceProject/Projects'

const SideBar = () => {
  return (
    <aside className="h-full w-full p-4 bg-neutral-100">

      <Link href="/">
        <Image src="/LOGO.png" alt="Logo" width={160} height={50} />
      </Link>

      <Separator className="my-4 bg-black" />

      <WorkSpaceSwitcher />

      <Separator className="my-4 bg-black" />

      <Navigation />

      <Separator className="my-4 bg-black" />

      <WorkSpaceProjects />

    </aside>
  )
}

export default SideBar
