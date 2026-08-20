import { PaymentPage } from '@/components/PaymentPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'en',title:'Make a payment',description:'Secure Travel & Service booking payments through Wompi.',path:'/en/payment',englishPath:'/en/payment',spanishPath:'/realizar-pago'})
export default function Page(){return <PaymentPage lang="en"/>}
