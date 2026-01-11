class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

from types import SimpleNamespace
my_obj = SimpleNamespace(x=10, y=20, z=5)

def log_three_d(p):
    print(f"{p.x}, {p.y}, {p.z}")

standard_point = Point(1, 2)
log_three_d(standard_point) 


