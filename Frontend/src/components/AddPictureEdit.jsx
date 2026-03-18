import { PhotoIcon2 } from "@/icon"

function AddPictureEdit(props) {
  const { file, setFile, image, setImage } = props

  let imageUrl = file ? URL.createObjectURL(file) : image ? image : ''

  const hdlFileChange = (e) => {
    setFile(e.target.files[0])
  }
  const removePic = e => {
    e.stopPropagation()
    document.getElementById('input-file').value = ''
    setFile(null)
    setImage('')
  }

  return (
    <div className="flex flex-col p-2 border rounded-lg">
      <div className="min-h-40 bg-slate-100 relative cursor-pointer hover:bg-slate-200"
        onClick={() => document.getElementById('input-file').click()} >
        <input type="file" id="input-file" className="hidden"
          onChange={hdlFileChange} />
        <img src={imageUrl} className="h-full block mx-auto max-h-[300px] object-contain" />
        {(file || image) &&
          <button className="btn btn-sm btn-circle btn-dash btn-error absolute top-1 right-1 opacity-60"
            onClick={removePic}>x</button>
        }
        {(!file && !image) && <PhotoIcon2 className='w-10 absolute top-10 right-1/2 translate-1/2 opacity-40' />}
      </div>
    </div>
  )
}

export default AddPictureEdit