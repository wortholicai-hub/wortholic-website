import React from "react";

export default function DeliveryModel() {
  return (
    <section className="bg-white px-4 py-20 dark:bg-[#081019]">
      <div className="container">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#d8ecec] bg-[linear-gradient(135deg,#f5fbfb_0%,#ffffff_55%,#eef8f8_100%)] p-8 shadow-[0_24px_80px_rgba(8,42,42,0.08)] dark:border-white/10 dark:bg-[linear-gradient(135deg,#0f1720_0%,#111b26_55%,#0b1420_100%)] md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-[#2b857a]">
            Wortholic delivery model
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl dark:text-white">
            Senior software execution across AI, web, cloud, security, and
            automation
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
              Wortholic works with startups and growth-stage teams that need
              more than generic outsourcing. We build production-grade AI
              products, web applications, internal tools, automation systems,
              and dedicated engineering pods that can move quickly without
              sacrificing delivery quality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
