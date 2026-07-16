"use client";
import Register from '@/components/Register'
import  { useState } from 'react'
import { RegiterFormInputs } from '../type';

const page = () => {
  const [registerForm, setRegisterForm] = useState<RegiterFormInputs>();
  return (
    <div>
      <Register setRegisterForm={setRegisterForm}/>
    </div>
  )
}

export default page