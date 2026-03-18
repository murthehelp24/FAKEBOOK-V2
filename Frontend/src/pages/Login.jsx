import RegisterForm from '@/components/RegisterForm'
import useUserStore from '@/stores/userStore'
import { loginSchema } from '@/validations/schema'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

function Login() {
  // const token = useUserStore(state => state.token)
  // const user = useUserStore(state => state.user)
  const login = useUserStore(state => state.login)
  const { register, handleSubmit, reset, formState } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit'
  })
  const { errors, isSubmitting, isValid } = formState

  const onSubmit = async (body) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const resp = await login(body)
      // toast.success(resp.data.message)
      // console.log(resp.data.user)
    } catch (error) {
      console.dir(error)
      const errMsg = error.response?.data.message || error.message
      toast.error(errMsg)
    }
  }

  return (
    <>
      <div className='h-175 pt-20 pb-28 bg-base-200'>
        <div className="p-5 max-w-5xl mx-auto min-h-135 flex justify-between max-md:flex-col">
          <div className=" flex flex-col gap-4 mt-20 basis-3/5 max-md:text-center">
            <div className="text-5xl text-primary font-bold">Fackbook</div>
            <h2 className='text-[30px] leading-8 mt-3 w-128.5 max-md: w-auto'>Fakebook helps you connect and share with the people your life.</h2>
            <div className="badge badge-soft badge-error max-md: mx-auto">*** This site is not real Facebook ***</div>

            <input type="checkbox" value="dark" className="toggle theme-controller" />
            {/* <p className='mx-2'>Hello, {user?.firstName}</p> */}
          </div >
          <div className=" flex-1">
            <div className="card bg-base-100 w-full h-87.5 shadow-xl mt-8">
              <form onSubmit={handleSubmit(onSubmit)}>

                <fieldset disabled={isSubmitting}>
                  <div className="card-body p-4">

                    <div className="w-full">
                      <input type="text" className='input w-full'
                        placeholder='E-mail or Phone number'
                        {...register('identity')}
                      />
                      <p className='text text-error'>{errors.identity?.message}</p>
                    </div>

                    <div className="w-full">
                      <input type="text" className='input w-full'
                        placeholder='Password'
                        {...register('password')}
                      />
                      <p className='text text-error'>{errors.password?.message}</p>
                    </div>

                    <button className='btn btn-primary text-xl' disabled={!isValid}>Login
                      {isSubmitting && <span className="loading loading-spinner text-info"></span>}
                    </button>
                    <p className='text-center cursor-pointer opacity-70' >Forgotten  password</p>
                    <div className='divider my-0' ></div>
                    <button className='btn btn-secondary text-lg'
                      onClick={() => document.getElementById('register-form').showModal()} type='button' >Create new account
                    </button>
                  </div>
                </fieldset>

              </form>
            </div>
          </div>
        </div>
      </div>

      <dialog id="register-form" className="modal">
        <div className="modal-box">

          <h3 className="text-3xl text-center opacity-70">Create new account</h3>
          <RegisterForm />

        </div>
      </dialog>
    </>
  )
}

export default Login