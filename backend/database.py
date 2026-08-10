from models import Device, Room, Recording, Event, Automation


# Mock data - frontend bilan mos
devices_db: list[Device] = [
    Device(id="cam-01", name="Kirish eshigi", place="Hovli", kind="camera", signal=92, battery=78, distance=6, online=True, recording=True),
    Device(id="cam-02", name="Garaj kamerasi", place="Garaj", kind="camera", signal=74, battery=54, distance=14, online=True, recording=True),
    Device(id="cam-03", name="Orqa hovli", place="Bog'", kind="camera", signal=61, battery=31, distance=22, online=True, recording=False),
    Device(id="cam-04", name="Zina kamerasi", place="Podezd", kind="camera", signal=38, battery=12, distance=35, online=False, recording=False),
    Device(id="snr-01", name="Harakat sensori", place="Dahliz", kind="sensor", signal=88, battery=64, distance=4, online=True),
    Device(id="lck-01", name="Aqlli qulf", place="Kirish", kind="lock", signal=81, battery=90, distance=5, online=True),
    Device(id="spk-01", name="Ogohlantirish karnay", place="Hovli", kind="speaker", signal=70, battery=45, distance=9, online=True),
    Device(id="drn-01", name="Patrul dron", place="Tom", kind="drone", signal=55, battery=27, distance=41, online=False),
]

rooms_db: list[Room] = [
    Room(id="r1", name="Kirish / Dahliz", temp=22, humidity=41, device_ids=["cam-01", "snr-01", "lck-01"], status="kuzatuvda"),
    Room(id="r2", name="Mehmonxona", temp=24, humidity=38, device_ids=["spk-01"], status="xavfsiz"),
    Room(id="r3", name="Garaj", temp=18, humidity=52, device_ids=["cam-02"], status="xavfsiz"),
    Room(id="r4", name="Hovli va bog'", temp=16, humidity=63, device_ids=["cam-03", "drn-01"], status="diqqat"),
    Room(id="r5", name="Podezd", temp=19, humidity=47, device_ids=["cam-04"], status="diqqat"),
]

recordings_db: list[Recording] = [
    Recording(id="v1", device="Kirish eshigi", title="Eshik oldida odam", time="Bugun 02:04", duration="00:42", size="84 MB", tag="harakat"),
    Recording(id="v2", device="Garaj kamerasi", title="Avtomobil kirdi", time="Bugun 01:47", duration="01:18", size="142 MB", tag="harakat"),
    Recording(id="v3", device="Orqa hovli", title="Kechki jadval yozuvi", time="Bugun 00:00", duration="10:00", size="1.1 GB", tag="jadval"),
    Recording(id="v4", device="Ogohlantirish karnay", title="Baland ovoz aniqlandi", time="Kecha 23:12", duration="00:20", size="12 MB", tag="ovoz"),
    Recording(id="v5", device="Aqlli qulf", title="Qulf kodi kiritildi", time="Kecha 21:36", duration="00:08", size="6 MB", tag="harakat"),
]

events_db: list[Event] = [
    Event(time="02:04", text="Kirish eshigi: harakat aniqlandi", level="warn"),
    Event(time="01:47", text="Garaj kamerasi: yozuv saqlandi", level="info"),
    Event(time="01:12", text="Zina kamerasi aloqani yo'qotdi", level="alert"),
    Event(time="00:38", text="Aqlli qulf yopildi", level="info"),
]

automations_db: list[Automation] = [
    Automation(id="a1", name="Tungi qo'riqlash", when="Har kuni 23:00 da", then="Barcha kameralar yozuvga o'tadi", active=True),
    Automation(id="a2", name="Mehmon rejimi", when="Aqlli qulf ochilganda", then="Dahliz chiroqlari yoqiladi", active=True),
    Automation(id="a3", name="Notanish yuz", when="AI notanish yuzni ko'rsa", then="Telefonga bildirishnoma + 30s yozuv", active=True),
    Automation(id="a4", name="Batareya ogohligi", when="Zaryad 20% dan pastga tushsa", then="Egasiga eslatma yuboriladi", active=False),
    Automation(id="a5", name="Hech kim yo'q", when="Uyda hech kim bo'lmaganda", then="Dron 30 daqiqada bir patrul qiladi", active=False),
]


def get_device(device_id: str) -> Device | None:
    return next((d for d in devices_db if d.id == device_id), None)


def get_room(room_id: str) -> Room | None:
    return next((r for r in rooms_db if r.id == room_id), None)


def get_automation(automation_id: str) -> Automation | None:
    return next((a for a in automations_db if a.id == automation_id), None)
