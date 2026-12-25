import React, { useEffect, useState } from 'react'
import LockIcon from "@mui/icons-material/Lock";
import { LinkAuthenticationElement, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useCreateOrderMutation } from '@/redux/features/orders/ordersApi';
import { useLoadUserQuery } from '@/redux/features/api/apiSlice';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

type Props = {
  setOpen: any;
  data: any;
}

const CheckoutForm = ({ setOpen, data }: Props) => {

  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState<any>("");
  const [createOrder, { data: orderData, error }] = useCreateOrderMutation();
  const [loadUser, setLoadUser] = useState(false);
  const { refetch } = useLoadUserQuery(undefined, { skip: true });
  const [isLoading, setIsLoading] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(true);


  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!stripe || !elements) {
      return;
    }
    setIsLoading(true);
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin,
      },
      redirect: 'if_required',
    });
    if (error) {
      setIsLoading(false);
      setMessage(error.message);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      setIsLoading(false);
      createOrder({ courseId: data._id, payment_info: paymentIntent });
    }
  };

  useEffect(() => {
    if (orderData) {
      refetch();
      setOpen(false);
      window.location.href = `/course-access/${data._id}`;
    }
    if (error) {
      if ("data" in error) {
        const errorMessage = error as any;
        toast.error(errorMessage.data.message);
      }
    }
  }, [orderData, error]);

  return (
    <div className="px-6 pt-4 pb-6">
      <form id="payment-form" onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* Email field */}
        <div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#1a2235] px-3 py-2.5 transition-colors duration-200 focus-within:border-[#6366f1]">
            <LinkAuthenticationElement id="link-authentication-element" />
          </div>
        </div>

        {/* Payment methods — auto populated by Stripe */}
        <div>
          {/* Clickable header to toggle */}
          <button
            type="button"
            onClick={() => setIsPaymentOpen((prev) => !prev)}
            className="w-full flex items-center justify-between mb-2 group"
          >
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 group-hover:text-[#6366f1] transition-colors duration-200">
              Payment Details
            </p>
            <span
              className="text-gray-400 dark:text-gray-500 group-hover:text-[#6366f1] transition-all duration-300"
              style={{ transform: isPaymentOpen ? "rotate(180deg)" : "rotate(0deg)", display: "inline-flex" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </button>

          {/* Smooth collapse */}
          <div
            style={{
              display: "grid",
              gridTemplateRows: isPaymentOpen ? "1fr" : "0fr",
              transition: "grid-template-rows 0.35s ease",
            }}
          >
            <div className="overflow-hidden">
              <div className="rounded-xl border !border-gray-200 dark:!border-gray-700 !bg-gray-50 dark:!bg-[#1a2235] px-3 py-3 transition-colors duration-200 focus-within:border-[#6366f1]">
                <PaymentElement id="payment-element" />
              </div>
            </div>
          </div>
        </div>

        {/* Error / success message */}
        {message && (
          <div className="flex items-start gap-2 px-3 py-2.5 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50">
            <span className="text-red-500 text-xs mt-0.5">⚠</span>
            <p id="payment-message" className="text-xs text-red-600 dark:text-red-400">
              {message}
            </p>
          </div>
        )}

        {/* Pay button */}
        <button
          id="submit"
          disabled={isLoading || !stripe || !elements}
          className={`w-full py-3.5 rounded-xl font-semibold font-Poppins text-[15px] text-white
            transition-all duration-200
            ${isLoading || !stripe || !elements
              ? "bg-gray-300 dark:bg-gray-700 cursor-not-allowed"
              : "bg-gradient-to-r from-[#6366f1] to-[#a855f7] hover:from-[#4f52e0] hover:to-[#9333ea] shadow-md hover:shadow-lg active:scale-[0.98] cursor-pointer"
            }`}
        >
          <span id="button-text">
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span
                  id="spinner"
                  className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white inline-block"
                  style={{ animation: "spin 0.7s linear infinite" }}
                />
                Processing...
              </span>
            ) : (
              `Pay $${data?.price}`
            )}
          </span>
        </button>

      </form>

      {/* Secure badge */}
      <div className="flex items-center justify-center gap-1.5 mt-4">
        <LockIcon className="!text-[12px] text-gray-400" />
        <p className="text-[11px] text-gray-400">
          Secured by <span className="font-semibold text-[#6366f1]">Stripe</span>
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}

export default CheckoutForm;
