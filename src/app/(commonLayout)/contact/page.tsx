import React from 'react'

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white p-6">
      
      <div className="max-w-2xl mx-auto bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
        
        <h1 className="text-2xl font-bold mb-4">
          Contact Page
        </h1>

        <p className="mb-4 text-gray-700 dark:text-gray-300">
          Feel free to contact us anytime!
        </p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-white dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-white dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600 outline-none"
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded bg-white dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600 outline-none"
        
          ></textarea>

          <button
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
          >
            Send Message
          </button>
        </form>

      </div>

    </div>
  )
}

export default ContactPage