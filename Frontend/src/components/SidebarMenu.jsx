import useUserStore from '@/stores/userStore'
import React from 'react'
import MenuItem from './MenuItem'
import Avatar from './Avatar'
import { Link } from 'react-router'
import { BookmarkIcon, ClockIcon, FriendsIcon, GroupIcon, MoreIcon, PlayIcon } from '@/icon'


function SidebarMenu() {
  const user = useUserStore(state => state.user)
  return (
    <div className='fixed top-14 h-full w-87.5 pt-2 overflow-auto flex flex-col gap-2 min-w-55  max-xl:hidden'>
      <Link to='/profile'>
        <MenuItem icon={Avatar} text={`${user.firstName} ${user.lastName}`}
          className='w-11 h-11 rounded-full bg-state-200'
          imgSrc={user.profileImage}
        />
      </Link>
      <Link to='/friend'>
        <MenuItem icon={FriendsIcon} text='Friends'
          className='w-10' />
      </Link>
      <MenuItem icon={ClockIcon} text="Memories" className='w-10' />
      <MenuItem icon={BookmarkIcon} text="Save" className='w-10' />
      <MenuItem icon={GroupIcon} text="Group" className='w-10' />
      <MenuItem icon={PlayIcon} text="Video" className='w-10' />
      <MenuItem icon={MoreIcon} text="More.." className='w-10' />
    </div>
  )
}

export default SidebarMenu