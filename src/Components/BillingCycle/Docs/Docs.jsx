import React from 'react'
import Stepper from './Stepper'
import VerificationForm from './VerificationForm'
import OrderSummary from '../Hardware/OrderSummary'
import { useSelector } from 'react-redux'


const Docs = ({ formData, setFormData, handleFileChange, status }) => {
   
const cartItems = useSelector((state) => state.cart.items);

  return (
    <div>
      <Stepper />
      <div className='flex justify-center gap-10'>
        <VerificationForm 
        formData={formData}
        setFormData={setFormData} 
        handleFileChange={handleFileChange} 
      />
      
      
      <OrderSummary 
       items={cartItems}
          buttonText="Continue"
          nextRoute="/review"
        />
      </div>
      
    </div>
  )
}

export default Docs
