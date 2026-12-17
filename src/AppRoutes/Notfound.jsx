import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Notfound = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen  from-[#c7d2fe] to-[#f5f7ff] flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl shadow-indigo-200/60 px-8 py-10 text-center">
        <h1 className="text-8xl font-extrabold leading-none  from-[#e8936a] to-[#6b543f] bg-clip-text text-transparent">
          404
        </h1>

        <h2 className="mt-5 text-xl font-semibold text-[#1e1b4b]">
          Bogga lama helin
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Bogga aad raadinayso ma jiro ama waa la guuriyay.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            to="/"
            className="bg-[#1e1b4b] text-white rounded-xl py-3 font-medium hover:bg-[#2d2a6e] transition-colors"
          >
            Aad Dashboard
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="text-[#1e1b4b] rounded-xl py-3 font-medium border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Dib u noqo
          </button>
        </div>
      </div>
    </div>
  )
}

export default Notfound