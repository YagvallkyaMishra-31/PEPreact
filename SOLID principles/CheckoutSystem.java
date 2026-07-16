interface PaymentProvider{
    public void charges();
}
interface Refund{
    public void refund();
}
interface PartialCapture{
    public void keep();
}
class Stripe implements Refund, PaymentProvider{
    public void charges(){
        System.out.println("Charges deducted");
    }
    public void refund(){
        System.out.println("Refund completed");
    }
}
class PayPal implements PartialCapture, Refund, PaymentProvider{
    public void charges(){
        System.out.println("Charges deducted");
    }
    public void refund(){
        System.out.println("Refund completed");
    }
    public void keep(){
        System.out.println("Partially refunded");
    }
}
class StoreCredit implements PaymentProvider{
    public void charges(){
        System.out.println("Charges deducted");
    }
}
interface RetryPolicy{
    public void retry();
}

class Idempotent implements RetryPolicy{
    public void retry(){
        System.out.println("Payment Completed...Please wait for confirmation....");
    }
}

class NonIdempotent implements RetryPolicy{
    public void retry(){
        System.out.println("Payment Failed...Payment Failed....");
    }
}

interface FraudCheck{
    public void fraudCheck();
}

class EU implements FraudCheck{
    public void fraudCheck(){
        System.out.print("EU fraud check...");
    }
}

class OtherCountries implements FraudCheck{
    public void fraudCheck(){
        System.out.println("Other countries fraud check...");
    }
}

class Checkout{
    private PaymentGateway paymentGateway;
    private RetryPolicy retryPolicy;
    private FraudCheck fraudCheck;

    public CheckoutService(
            PaymentGateway paymentGateway,
            RetryPolicy retryPolicy,
            FraudCheck fraudCheck) {

        this.paymentGateway = paymentGateway;
        this.retryPolicy = retryPolicy;
        this.fraudCheck = fraudCheck;
    }

    public void checkout(double amount) {

        System.out.println("Starting Checkout...\n");

        if (!fraudCheck.check()) {
            System.out.println("Fraud Detected.");
            return;
        }

        boolean success = paymentGateway.charge(amount);

        if (!success) {
            retryPolicy.retry();
        } else {
            System.out.println("Payment Successful.");
        }
    }
}
