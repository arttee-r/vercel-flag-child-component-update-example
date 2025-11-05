"use client";

interface Props {
  featureFlag: boolean;
}

export default function Child1Client({ featureFlag }: Props) {
  return (
    <section style={{ padding: 32, color: 'green' , border: '2px solid green' }}>
      <h2>Child 1 - client component reading feature flag</h2>
      <p>Feature Flag Value child 1 client component: {featureFlag ? 'Enabled' : 'Disabled'}</p>
    </section>
  );
}
