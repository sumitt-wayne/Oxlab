const steps = [
  { step: '01', title: 'Create Account', desc: 'Sign up for free and get instant access to all labs.' },
  { step: '02', title: 'Launch a Lab', desc: 'Choose a vulnerability category and start your isolated Docker lab.' },
  { step: '03', title: 'Find the Flag', desc: 'Exploit the vulnerability, capture the flag, and earn points.' },
]

export default function HowItWorks() {
  return (
    <section className="bg-gray-50 border-y border-gray-100 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-green-600 font-semibold text-sm mb-3 tracking-wide uppercase">How It Works</p>
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Start hacking in minutes</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {steps.map((item) => (
            <div key={item.step} className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-4">{item.step}</div>
              <h3 className="font-semibold text-gray-900 mb-2 text-lg">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
