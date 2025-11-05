import Child1Client from './Child1Client';
import { getFeatureFlag } from '../utils/getFeatureFlag';

export default async function Child1() {
  const featureFlag = await getFeatureFlag();
  return (
  <section style={{ padding: 32, color: 'purple' , border: '2px solid purple' }}>
        <h2>Child 1 -Server component wrapper</h2>
        <Child1Client featureFlag={featureFlag} />
     </section>
  

);
}
