import { Calculator, Info } from 'lucide-react'
import { useMemo, useState } from 'react'

const numberFormatter = new Intl.NumberFormat('en-SG')
const currencyFormatter = new Intl.NumberFormat('en-SG', {
  style: 'currency',
  currency: 'SGD',
  maximumFractionDigits: 2,
})

function formatCurrency(value: number) {
  return currencyFormatter.format(value).replace('$', 'SGD ')
}

function LoanCalculator() {
  const [amount, setAmount] = useState(30000)
  const [years, setYears] = useState(5)
  const [annualRate, setAnnualRate] = useState(3.85)

  const result = useMemo(() => {
    const months = years * 12
    const monthlyRate = annualRate / 100 / 12

    if (months <= 0) {
      return {
        monthly: 0,
        total: 0,
        months,
      }
    }

    if (monthlyRate === 0) {
      const monthly = amount / months

      return {
        monthly,
        total: amount,
        months,
      }
    }

    const monthly =
      (amount * monthlyRate * (1 + monthlyRate) ** months) /
      ((1 + monthlyRate) ** months - 1)

    return {
      monthly,
      total: monthly * months,
      months,
    }
  }, [amount, annualRate, years])

  return (
    <section id="calculator" className="bg-[#24170f] px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <div className="text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#f1d88c]">
            Loan Calculator
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Estimate a monthly repayment
          </h2>
          <p className="mt-5 text-base leading-7 text-[#f7e7c7]">
            Adjust the amount, tenure, and annual percentage rate to view a
            simple repayment estimate. This calculator is for general reference
            only and is not a quotation, approval, or offer.
          </p>

          <div className="mt-8 rounded-lg border border-[#d8b35f]/35 bg-white/10 p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#f1d88c]" />
              <p className="text-sm leading-6 text-[#f7e7c7]">
                No information entered here is submitted or stored. Backend
                processing can be added later only if explicitly required.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#d8b35f]/35 bg-[#fffaf0] p-6 shadow-2xl shadow-black/20 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#3c281a] text-[#f1d88c]">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-semibold text-[#24170f]">
                Repayment estimate
              </h3>
              <p className="text-sm text-[#614737]">Frontend-only calculator</p>
            </div>
          </div>

          <div className="mt-8 grid gap-6">
            <div className="block text-sm font-semibold text-[#3c281a]">
              <label htmlFor="loan-amount">Desired amount</label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  id="loan-amount"
                  className="w-full rounded-md border border-[#d8cbb6] bg-white px-4 py-3 text-[#2d2017] outline-none focus:border-[#9b712f] focus:ring-4 focus:ring-[#d8b35f]/20 sm:max-w-[12rem]"
                  min={1000}
                  step={500}
                  type="number"
                  value={amount}
                  onChange={(event) => setAmount(Number(event.target.value))}
                />
                <input
                  className="w-full accent-[#9b712f]"
                  min={1000}
                  max={100000}
                  step={500}
                  type="range"
                  value={amount}
                  onChange={(event) => setAmount(Number(event.target.value))}
                  aria-label="Adjust desired amount"
                />
              </div>
              <span className="mt-2 block text-xs font-medium text-[#76521f]">
                SGD {numberFormatter.format(amount)}
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="block text-sm font-semibold text-[#3c281a]">
                <label htmlFor="loan-years">Tenure in years</label>
                <input
                  id="loan-years"
                  className="mt-2 w-full rounded-md border border-[#d8cbb6] bg-white px-4 py-3 text-[#2d2017] outline-none focus:border-[#9b712f] focus:ring-4 focus:ring-[#d8b35f]/20"
                  min={1}
                  max={10}
                  step={1}
                  type="number"
                  value={years}
                  onChange={(event) => setYears(Number(event.target.value))}
                />
              </div>

              <div className="block text-sm font-semibold text-[#3c281a]">
                <label htmlFor="loan-annual-rate">Annual percentage rate</label>
                <input
                  id="loan-annual-rate"
                  className="mt-2 w-full rounded-md border border-[#d8cbb6] bg-white px-4 py-3 text-[#2d2017] outline-none focus:border-[#9b712f] focus:ring-4 focus:ring-[#d8b35f]/20"
                  min={0}
                  max={36}
                  step={0.01}
                  type="number"
                  value={annualRate}
                  onChange={(event) => setAnnualRate(Number(event.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 rounded-lg border border-[#eadfca] bg-white p-5 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8a6124]">
                Monthly estimate
              </p>
              <p className="mt-2 text-2xl font-semibold text-[#24170f]">
                {formatCurrency(result.monthly)}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8a6124]">
                Total estimate
              </p>
              <p className="mt-2 text-lg font-semibold text-[#24170f]">
                {formatCurrency(result.total)}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8a6124]">
                Tenure
              </p>
              <p className="mt-2 text-lg font-semibold text-[#24170f]">
                {result.months} months
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LoanCalculator
