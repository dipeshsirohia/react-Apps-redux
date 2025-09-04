 import React from 'react'
 
const Contact = ( {info} ) => {
  let i = 0;
  return (
    <section id="Contact" className="py-20 px-6 animate-slide-in-up">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-primary mb-6">{info.contact[i++]}</h2>
        <p>
          {info.contact[i++]}{" "}
          <a
            href="mailto:dipeshsirohia@gmail.com"
            className="text-secondary underline"
          >
            {info.contact[i++]}
          </a>
        </p>
        <div className="flex justify-center gap-6 mt-4 mb-10">
          <a href="https://www.linkedin.com/in/dipesh-sirohia/">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
              className="h-8"
            />
          </a>
          <a href="https://github.com/dipeshsirohia">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              className="h-8"
            />
          </a>
          <a href="https://www.codechef.com/users/dipesh_sh">
            <img
              src="https://cdn-icons-png.flaticon.com/512/5968/5968672.png"
              className="h-8"
            />
          </a>
          <a href="https://leetcode.com/problemset/">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
              className="h-8"
            />
          </a>
        </div>
        <form className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md space-y-4">
          <input
            type="text"
            placeholder={info.contact[i++]}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
            required
          />
          <input
            type="email"
            placeholder={info.contact[i++]}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
            required
          />
          <textarea
            placeholder={info.contact[i++]}
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
            required
            defaultValue={""}
          />
          <button
            type="submit"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary"
          >
            {info.contact[i++]}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

 
 
 
 