def detect_ddos(requests_per_second):
    THRESHOLD = 100
    if requests_per_second > THRESHOLD:
        return "ATTACK"
    return "NORMAL"

print(detect_ddos(120))
