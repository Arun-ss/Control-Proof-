import hashlib; def blind_hash(x): return "BLIND-" + hashlib.sha256(x.encode()).hexdigest()[:12] 
