# The Four Pillars of OOP in TypeScript: What They Are and Why They Actually Matter

Here's something most developers figure out the hard way: writing code that works and writing code that *stays* working as a project grows are two completely different skills.

When a project is small, you can get away with almost anything. But once a codebase starts growing, with more features, more contributors, and more moving parts, things fall apart fast if there's no structure holding it together.

That's the whole point of Object-Oriented Programming. It gives you four core principles — **Encapsulation, Abstraction, Inheritance, and Polymorphism** — that help you write code which doesn't turn into a tangled mess six months later.

Let's go through each one in plain English, with real examples.

---

## 1. Encapsulation: Your Class's Business Stays Its Own Business

Imagine you're using a coffee machine. You press a button, coffee comes out. You don't know (or care) how the water heats up, how the grinder works, or how the pump pressure is controlled. All of that is hidden from you. You only see what you need to interact with.

That's encapsulation.

In code, it means keeping the internal details of a class private and only exposing what the outside world actually needs.

```typescript
class BankAccount {
  private balance: number = 0;

  deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
    }
  }

  getBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount();
account.deposit(500);
console.log(account.getBalance()); // 500
console.log(account.balance);      // Error: 'balance' is private
```

The `balance` is marked `private`. Nobody outside this class can reach in and change it directly. The only way to interact with it is through `deposit()` and `getBalance()`, which you control completely.

Without this, any part of your app could do `account.balance = -99999` and you'd have no way to prevent it. In a big project, that kind of thing causes bugs that take hours to track down.

---

## 2. Abstraction: Don't Make People Care About Things They Shouldn't

When you call `fetch()` in JavaScript, you don't think about TCP connections, DNS lookups, or HTTP headers being assembled byte by byte. You just write `fetch(url)` and deal with the response. Everything underneath is hidden away.

That's abstraction. You show *what* something does, not *how* it does it.

In TypeScript, abstract classes are a great way to set this up:

```typescript
abstract class PaymentService {
  abstract processPayment(amount: number): void;

  printReceipt(amount: number): void {
    console.log(`Payment of $${amount} confirmed.`);
  }
}

class StripeService extends PaymentService {
  processPayment(amount: number): void {
    console.log(`Charging $${amount} through Stripe...`);
    this.printReceipt(amount);
  }
}

class PayPalService extends PaymentService {
  processPayment(amount: number): void {
    console.log(`Sending $${amount} through PayPal...`);
    this.printReceipt(amount);
  }
}
```

The `abstract` keyword on `processPayment` is TypeScript saying: "Any class that extends this *must* implement this method, no exceptions." The shared `printReceipt` logic sits in one place, and each provider fills in its own version of the payment step.

The rest of your app doesn't need to know whether you're using Stripe or PayPal. It just calls `processPayment()` and moves on. If you switch providers later, nothing else has to change.

---

## 3. Inheritance: Write It Once, Use It Everywhere

Let's say you're building a platform with multiple user types: regular users, admins, moderators. All of them have a name and an email. All of them can log in. But admins have extra permissions, and moderators have extra tools.

Without inheritance, you'd copy and paste the same base logic into every single user class. Then one day you need to change how `getInfo()` works, and suddenly you're updating it in five different places, hoping you didn't miss one.

Inheritance solves this cleanly:

```typescript
class User {
  constructor(public name: string, public email: string) {}

  getInfo(): string {
    return `${this.name} (${this.email})`;
  }
}

class AdminUser extends User {
  constructor(name: string, email: string, public role: string) {
    super(name, email);
  }

  getInfo(): string {
    return `${super.getInfo()} - Role: ${this.role}`;
  }
}

const admin = new AdminUser("Sara", "sara@example.com", "Super Admin");
console.log(admin.getInfo());
// Sara (sara@example.com) - Role: Super Admin
```

`AdminUser` gets everything `User` has for free. It only defines what's different about it. When the base `User` logic changes, every class that extends it gets the update automatically.

One place to update. Zero places to forget.

A word of caution though: inheritance is easy to overuse. If you find yourself building chains three or four levels deep — `User → AdminUser → SuperAdminUser → LegacyAdminUser` — that's usually a sign to stop and consider composition instead. Inheritance works best when the relationship is genuinely "is-a" (an `AdminUser` *is* a `User`), not just "kind of similar to."

---

## 4. Polymorphism: Same Action, Different Behavior

Here's a question worth sitting with: what if the code that *triggers* an action doesn't need to know anything about the code that *executes* it?

That's polymorphism. And once you've felt how useful it is, you'll start seeing places to use it everywhere.

The music app analogy is a good one — a play button that works across local files, Spotify streams, and YouTube videos without caring what's underneath. But the more concrete version is this: imagine you're building a notification system. You want to support email, SMS, and push — and maybe Slack next month. If your sending logic is hardcoded to a type, every new channel means rewriting existing code. With polymorphism, you add one new class and you're done.

```typescript
abstract class Notification {
  abstract send(message: string): void;
}

class EmailNotification extends Notification {
  send(message: string): void {
    console.log(`Email: ${message}`);
  }
}

class SMSNotification extends Notification {
  send(message: string): void {
    console.log(`SMS: ${message}`);
  }
}

class PushNotification extends Notification {
  send(message: string): void {
    console.log(`Push: ${message}`);
  }
}

function notifyUser(notification: Notification, message: string): void {
  notification.send(message);
}

notifyUser(new EmailNotification(), "Your order has shipped.");
notifyUser(new SMSNotification(), "Your order has shipped.");
notifyUser(new PushNotification(), "Your order has shipped.");
```

`notifyUser` doesn't know or care what kind of notification it's dealing with. It just calls `.send()`. Each class figures out the rest.

Now if you need to add a Slack notification, you create one new class and pass it in. The `notifyUser` function doesn't change at all. Your existing code stays untouched.

---

## How They Work Together

These four pillars aren't four separate tools you pick between. They naturally layer on top of each other.

Encapsulation keeps each class responsible for its own data. Abstraction makes those classes easy to work with from the outside. Inheritance means you're not copying logic between classes. And polymorphism means you can swap out different implementations without rewriting the code that uses them.

Together, they make it possible to work on one part of a large codebase without worrying that you're about to break something on the other side of the project.

---

## Wrapping Up

If you're just getting started with OOP, don't try to apply all four pillars at once. That's a fast track to overthinking it.

Start by looking at code you've already written. Do you have logic that's copy-pasted in multiple places? That's where inheritance helps. Do you have properties that anything in the codebase can freely modify? That's where encapsulation comes in.

The pillars are solutions to real problems. Once you've felt those problems yourself, the solutions start making a lot more sense.

TypeScript makes this even better by catching mistakes at compile time. But here's the thing worth remembering: these pillars aren't TypeScript features. They're ways of *thinking* about code. You can apply them in Python, Java, or even JavaScript without types. TypeScript just makes the feedback loop faster — it tells you when you've violated a contract before your app runs, not after.

The real skill isn't memorizing the four names. It's developing the instinct to notice when code is getting hard to change, and knowing which pillar to reach for. That instinct only comes from writing code, breaking it, and cleaning it up. The pillars give you the vocabulary for what you're doing when you fix it.
