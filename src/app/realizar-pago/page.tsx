import { PaymentPage } from '@/components/PaymentPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'es',title:'Realizar un pago',description:'Pago seguro de reservas de Travel & Service mediante Wompi.',path:'/realizar-pago',englishPath:'/en/payment',spanishPath:'/realizar-pago'})
export default function Page(){return <PaymentPage lang="es"/>}
