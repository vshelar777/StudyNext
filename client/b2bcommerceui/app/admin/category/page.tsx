'use client'
import { CategoryFormInputs } from '@/app/type'
import CategoryForm from '@/components/admin/CategoryForm'
import React, { useState } from 'react'

const page = () => {
  const [categoryFormData, setcategoryFormData] = useState<CategoryFormInputs>()
  return (
    <div>
        <CategoryForm setCategoryForm={setcategoryFormData}></CategoryForm>
    </div>
  )
}

export default page