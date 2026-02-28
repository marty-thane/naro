## STAG client: UJEP WS quickstart

This repo demonstrates a minimal flow against UJEP IS/STAG REST2 services to resolve a student from an external login and fetch their study info.

Base URL: `https://ws.ujep.cz/ws/services/rest2`

References:
- UJEP IS/STAG Web Services: [ws.ujep.cz/ws/web](https://ws.ujep.cz/ws/web)

### Environment

Set these variables as needed:
- `STAG_BASE_URL` (default `https://ws.ujep.cz/ws/services/rest2`)
- `STAG_USER` and `STAG_PASSWORD` for HTTP Basic (some endpoints require it depending on deployment)

### 1) Resolve osobní čísla by external login

Endpoint: `users/getOsobniCislaByExternalLogin`

Params:
- `login` (string) – external login (e.g., university account)
- `pouzeStudujici` (boolean, default true)

Example (curl):

```bash
curl -s \
  -u "$STAG_USER:$STAG_PASSWORD" \
  --get "${STAG_BASE_URL:-https://ws.ujep.cz/ws/services/rest2}/users/getOsobniCislaByExternalLogin" \
  --data-urlencode "login=$LOGIN" \
  --data-urlencode "pouzeStudujici=true" \
  -H "Accept: application/json"
```

Python snippet:

```python
import os, requests
from requests.auth import HTTPBasicAuth

base = os.environ.get("STAG_BASE_URL", "https://ws.ujep.cz/ws/services/rest2")
user = os.environ.get("STAG_USER")
pwd = os.environ.get("STAG_PASSWORD")
login = os.environ["LOGIN"]  # set externally

resp = requests.get(
    f"{base}/users/getOsobniCislaByExternalLogin",
    params={"login": login, "pouzeStudujici": True},
    headers={"Accept": "application/json"},
    auth=HTTPBasicAuth(user, pwd) if user and pwd else None,
    timeout=30,
)
resp.raise_for_status()
os_cisla = resp.json()
```

`os_cisla` can contain one or more personal numbers.

### 2) Fetch student info per osobní číslo

Endpoint: `student/getStudentInfo`

Params:
- `stagUser` (string)
- `osCislo` (string)
- `rok` (string, optional)
- `zobrazovatSimsUdaje` (boolean, optional, privileged)
- `lang` (string, optional)

Example (curl):

```bash
curl -s \
  -u "$STAG_USER:$STAG_PASSWORD" \
  --get "${STAG_BASE_URL:-https://ws.ujep.cz/ws/services/rest2}/student/getStudentInfo" \
  --data-urlencode "stagUser=STUDENT" \
  --data-urlencode "osCislo=$OS_CISLO" \
  -H "Accept: application/json"
```

Python snippet:

```python
def get_student_info(os_cislo: str, stag_user: str = "STUDENT", year: str | None = None):
    params = {"stagUser": stag_user, "osCislo": os_cislo}
    if year:
        params["rok"] = year
    r = requests.get(
        f"{base}/student/getStudentInfo",
        params=params,
        headers={"Accept": "application/json"},
        auth=HTTPBasicAuth(user, pwd) if user and pwd else None,
        timeout=30,
    )
    r.raise_for_status()
    return r.json()

all_students = [get_student_info(osc) for osc in os_cisla]
```

Example resulting JSON for one student:

```json
{
  "osCislo": "...",
  "jmeno": "Pavel",
  "prijmeni": "FALTA",
  "titulPred": null,
  "titulZa": null,
  "stav": "S",
  "userName": "...",
  "stprIdno": "...",
  "nazevSp": "Aplikovaná informatika",
  "fakultaSp": "PRF",
  "kodSp": "...",
  "formaSp": "P",
  "typSp": "B",
  "typSpKey": "7",
  "mistoVyuky": "U",
  "rocnik": "1",
  "financovani": "1",
  "oborKomb": "API",
  "oborIdnos": "...",
  "email": "...",
  "maxDobaDatum": null,
  "simsP58": null,
  "simsP59": null,
  "cisloKarty": "...",
  "pohlavi": "M",
  "rozvrhovyKrouzek": null,
  "studijniKruh": null,
  "evidovanBankovniUcet": "A"
}
```

### 3) List completed subjects for the student

Endpoint: `student/getStudentPredmetyAbsolvoval`

Params:
- `stagUser` (string) – osobní číslo studenta (role ST required; student can call for self)

Example (curl):

```bash
curl -s \
  -u "$STAG_USER:$STAG_PASSWORD" \
  --get "${STAG_BASE_URL:-https://ws.ujep.cz/ws/services/rest2}/student/getStudentPredmetyAbsolvoval" \
  --data-urlencode "stagUser=$OS_CISLO" \
  -H "Accept: application/json"
```

Python snippet:

```python
def get_completed_subjects(os_cislo: str):
    r = requests.get(
        f"{base}/student/getStudentPredmetyAbsolvoval",
        params={"stagUser": os_cislo},
        headers={"Accept": "application/json"},
        auth=HTTPBasicAuth(user, pwd) if user and pwd else None,
        timeout=30,
    )
    r.raise_for_status()
    return r.json()

completed = get_completed_subjects(os_cislo)
```

The response contains `predmetAbsolvoval` with course records and pass info.

### 4) Get student's study plan(s) for stplIdno

Endpoint: `programy/getPlanyStudenta`

Params:
- `osCislo` (string)
- `rok` (string, optional; defaults to current)
- `lang` (string, optional)

Example (curl):

```bash
curl -s \
  -u "$STAG_USER:$STAG_PASSWORD" \
  --get "${STAG_BASE_URL:-https://ws.ujep.cz/ws/services/rest2}/programy/getPlanyStudenta" \
  --data-urlencode "osCislo=$OS_CISLO" \
  -H "Accept: application/json"
```

Python snippet:

```python
def get_study_plans(os_cislo: str, year: str | None = None):
    params = {"osCislo": os_cislo}
    if year:
        params["rok"] = year
    r = requests.get(
        f"{base}/programy/getPlanyStudenta",
        params=params,
        headers={"Accept": "application/json"},
        auth=HTTPBasicAuth(user, pwd) if user and pwd else None,
        timeout=30,
    )
    r.raise_for_status()
    return r.json()

plans = get_study_plans(os_cislo)
# Extract stplIdno(s)
stpl_ids = [p.get("stplIdno") for p in (plans if isinstance(plans, list) else [plans]) if p.get("stplIdno")]
```

### 5) Get timetable by plan

Endpoint: `rozvrhy/getRozvrhByPlan`

Params:
- `stagUser` (string)
- `stplIdno` (long)
- `rocnik` (integer)
- Additional optional filters: `statuty`, `rok`, `semestr`, `datumOd`, `datumDo`, `vsechnyAkce`, `vsechnyCasyKonani`, `jenRozvrhoveAkce`, `jenBudouciAkce`, `lang`

Example (curl):

```bash
curl -s \
  -u "$STAG_USER:$STAG_PASSWORD" \
  --get "${STAG_BASE_URL:-https://ws.ujep.cz/ws/services/rest2}/rozvrhy/getRozvrhByPlan" \
  --data-urlencode "stagUser=$OS_CISLO" \
  --data-urlencode "stplIdno=$STPL_IDNO" \
  --data-urlencode "rocnik=1" \
  -H "Accept: application/json"
```

Python snippet:

```python
def get_timetable_by_plan(os_cislo: str, stpl_idno: int, rocnik: int, **kwargs):
    params = {"stagUser": os_cislo, "stplIdno": stpl_idno, "rocnik": rocnik}
    params.update(kwargs)
    r = requests.get(
        f"{base}/rozvrhy/getRozvrhByPlan",
        params=params,
        headers={"Accept": "application/json"},
        auth=HTTPBasicAuth(user, pwd) if user and pwd else None,
        timeout=30,
    )
    r.raise_for_status()
    return r.json()

rozvrh = get_timetable_by_plan(os_cislo, stpl_ids[0], rocnik=1)
```

This completes the chain: `login` → `osCislo` → `student info` → `completed subjects` → `stplIdno` → `timetable`.
### Notes
- Some deployments allow public access to these endpoints; others require HTTP Basic with a permitted role.
- Prefer environment variables over hardcoding credentials.
- Responses may vary slightly by deployment; treat fields defensively.

