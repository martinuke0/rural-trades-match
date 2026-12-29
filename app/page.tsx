'use client';

const jobs = [
  { title: 'Electrician - Data Center', location: 'Dallas, TX', pay: '$35-50/hr', trade: 'Electrician' },
  { title: 'HVAC Tech', location: 'Phoenix, AZ', pay: '$28-42/hr', trade: 'HVAC' },
  { title: 'Diesel Technician', location: 'Rural Iowa', pay: '$30-45/hr', trade: 'Diesel' },
  { title: 'Electrician - Residential', location: 'Orlando, FL', pay: '$30-48/hr', trade: 'Electrician' },
];

export default function Home() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">Skilled Trades Jobs</h1>
        <p className="text-center text-slate-600 mb-8">High-demand markets: Florida, Arizona, Texas & rural areas. More work than workers.</p>
        
        <div className="grid gap-4 md:grid-cols-2">
          {jobs.map((job, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow border">
              <h2 className="text-xl font-semibold">{job.title}</h2>
              <p className="text-slate-600">{job.location}</p>
              <p className="text-green-600 font-medium mt-2">{job.pay}</p>
              <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">{job.trade}</span>
              <button className="mt-4 w-full bg-slate-800 text-white py-2 rounded hover:bg-slate-900">I'm Interested</button>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Employers: Post a Job</h2>
          <p className="text-slate-600 mb-4">Reach qualified tradespeople in shortage areas.</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded">Post Job (Coming Soon)</button>
        </div>
      </div>
    </div>
  );
}
