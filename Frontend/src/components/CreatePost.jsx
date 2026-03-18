import React, { useEffect, useState } from 'react'
import Avatar from './Avatar'
import useUserStore from '@/stores/userStore'
import { ActivityIcon, CloseIcon, PhotoIcon, VideoIcon } from '@/icon'
import PostForm from './PostForm'

function CreatePost() {
  const user = useUserStore(state => state.user)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.getElementById('postForm').showModal()
    } else {
      document.getElementById('postForm').close()
    }
  }, [isOpen])
  return (
    <>
      <div className='card bg-base-100 shadow-xl'>
        <div className="card-body p-6">
          <div className="flex gap-2">
            <Avatar className='w-11 h-11 rounded-full' imgSrc={user.profileImage} />
            <button className='btn flex-1 rounded-full justify-start'
              onClick={() => setIsOpen(true)}
            >
              what do you think? {user.firstName}
            </button>
          </div>
          <div className="divider mt-1 mb-0"></div>
          <div className="flex gap-3 justify-between *:flex-1">
            <div className="flex gap-3 justify-center py-2 rounded-lg cursor-pointer hover:bg-gray-300">
              <VideoIcon className='w-6' />
              <span>Live /Stream</span>
            </div>
            <div className="flex gap-3 justify-center py-2 rounded-lg cursor-pointer hover:bg-gray-300">
              <PhotoIcon className='w-6' />
              <span>Photo /Video</span>
            </div>
            <div className="flex gap-3 justify-center py-2 rounded-lg cursor-pointer hover:bg-gray-300">
              <ActivityIcon className='w-6' />
              <span>ActivityIcon</span>
            </div>
          </div>
        </div>
      </div>
      <dialog id="postForm" className="modal" onClose={() => setIsOpen(false)}>
        <div className="modal-box">
          <button onClick={()=> setIsOpen(false)} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
          <CloseIcon/>
          </button>          
          {isOpen && <PostForm />}
        </div>
      </dialog>
    </>
  )
}

export default CreatePost