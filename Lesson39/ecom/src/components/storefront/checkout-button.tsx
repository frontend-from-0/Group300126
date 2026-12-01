import { Button } from '../ui/button';

export function CheckoutButton ({stripePriceId, quantity}: {stripePriceId:string, quantity: number}) {
  return (
    <form action="/api/checkout-sessions" method="POST">
        <input type="hidden" name='stripePriceId' value={stripePriceId}/>
        <input type="hidden" name='quantity' value={quantity}/>


        <Button type="submit" role="link">
          Purchaise now
        </Button>
    </form>
  )
}