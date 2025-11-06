import NodeCache from "node-cache";
export default class FeatureCache {
  constructor(windowMs = 5*60*1000){
    this.windowMs = windowMs;
    this.cache = new NodeCache({ stdTTL: 0, checkperiod: 60 });
  }
  addTransaction(accountId, ts){
    let list = this.cache.get(accountId) || [];
    list.push(ts);
    const cutoff = ts - this.windowMs;
    list = list.filter(t => t >= cutoff);
    this.cache.set(accountId, list);
    return list.length;
  }
  getVelocity(accountId, nowTs=Date.now()){
    const list = this.cache.get(accountId) || [];
    const cutoff = nowTs - this.windowMs;
    return list.filter(t=>t>=cutoff).length;
  }
}
