import { apiRegister, mainApi } from "@/api/mainApi"
import { registerSchema } from "@/validations/schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast, ToastContainer } from "react-toastify"


const RegisterForm = () => {
  const { register, handleSubmit, formState, reset } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit',
    defaultValues: {
      firstName: '',
      lastName: '',
      identity: '',
      password: '',
      confirmPassword: ''
    }
  })
  const { errors, isSubmitting } = formState

  const onSubmit = async (data) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      // const resp = await axios.post('http://localhost:8899/api/auth/register', data)
      // const resp = await apiRegister(data)
      const resp = await mainApi.post('/auth/register', data)
      toast.success(resp.data.message)
      document.getElementById('register-form').close()
      reset()
    } catch (error) {
      console.dir(error)
      const errMsg = error.response?.data.message || error.message
      // console.log(JSON.stringify(error, null, 2))
      toast.error(errMsg, { containerId: 'register-modal', position: 'top-center' })
    }
  }


  return (
    <>
      <ToastContainer containerId="register-modal" />
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => reset()}>✕</button>
      </form>
      <div className="text-3xl text-center opacity-70"></div>
      <div className="divider opacity-60"></div>
      <form onSubmit={handleSubmit(onSubmit)} >

        <fieldset className='flex flex-col gap-5 pt-3' disabled={isSubmitting}>
          <div className="flex gap-2">
            <div className="w-full">
              <input type="text" className='input w-full'
                placeholder='First name'
                {...register('firstName')}
              />
              <p className="text-sm text-error">{errors.firstName?.message}</p>
            </div>

            <div className="w-full">
              <input type="text" className='input w-full'
                placeholder='Last name'
                {...register('lastName')}
              />
              <p className="text-sm text-error">{errors.lastName?.message}</p>
            </div>
          </div>

          <div>
            <input type="text" className='input w-full'
              placeholder='E-mail or Phone number'
              {...register('identity')}
            />
            <p className="text-sm text-error">{errors.identity?.message}</p>
          </div>

          <div>
            <input type="text" className='input w-full'
              placeholder='New password'
              {...register('password')}
            />
            <p className="text-sm text-error">{errors.password?.message}</p>
          </div>

          <div>
            <input type="text" className='input w-full'
              placeholder='Confirm password'
              {...register('confirmPassword')}
            />
            <p className="text-sm text-error">{errors.confirmPassword?.message}</p>
          </div>
          <button className="btn btn-secondary text-xl" disabled={isSubmitting} >Sign up {isSubmitting && <span className="loading loading-spinner text-info mx-2"></span>}</button>
          <button className="btn btn-base-200 text-xl" type="button" onClick={() => reset()}>Clear</button>
        </fieldset>
      </form>

      {/* <div className="border">
        <pre className="text-error text-xs">
          {JSON.stringify(errors, (k, v) => k === 'ref' ? undefined : v, 2)}</pre>
      </div> */}

    </>
  )
}

export default RegisterForm