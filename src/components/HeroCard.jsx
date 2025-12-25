import React from 'react';
import { Linkedin, Instagram, Mail } from 'lucide-react';
import faisal from '../assets/faisalsir.jfif';

export default function HeroCard({ style }) {
  return (
    <div
      className=" w-[460px] sm:w-[340px] md:w-[340px] lg:w-[460px] bg-linear-to-r from-orange-700 to-orange-900 rounded-4xl p-1 shadow-2xl "
      style={style}
    >
      <div className="w-full h-84 bg-linear-to-2r from-orange-700 to-orange-800 rounded-2xl mb-4 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-4">
          <img
            src={faisal}
            alt="Faisal Qutbee"
            className="w-80 h-80 sm:w-60 sm:h-60 md:w-70 md:h-70 lg:w-80 lg:h-80 rounded-full object-cover border-2 border-orange-400 mt-3.5"
          />
        </div>
      </div>

      <div className=" flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold mb-2">
          <span className="bg-linear-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            Faisal
          </span>{' '}
          <span className="bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Qutbee
          </span>
        </h2>

        <p className="text-orange-200 text-lg mb-4">
          Creating & capturing what I love.
        </p>

        <div className="flex gap-4">
          <a className="w-12 h-12 rounded-lg flex items-center justify-center hover:text-blue-700 transition-colors">
            <Linkedin size={24} />
          </a>
          <a className="w-12 h-12 rounded-lg flex items-center justify-center hover:text-orange-500 transition-colors">
            <Instagram size={24} />
          </a>
          <a className="w-12 h-12 rounded-lg flex items-center justify-center hover:text-red-600 transition-colors">
            <Mail size={24} />
          </a>
        </div>
      </div>
    </div>
  );
}
