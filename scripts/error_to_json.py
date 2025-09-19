import json
import re
import time

input_file = '/var/logs/crud/error.log'
output_file = '/var/logs/crud/error.json'

log_pattern = re.compile(
    r'(?P<date>\d{4}/\d{2}/\d{2} \d{2}:\d{2}:\d{2}) \[(?P<level>\w+)\] (?P<pid>\d+)#(?P<tid>\d+): (?P<message>.*)'
)

with open(input_file, 'r') as f:
    f.seek(0, 2)  # Aller à la fin du fichier
    while True:
        line = f.readline()
        if not line:
            time.sleep(0.5)
            continue
        match = log_pattern.search(line)
        if match:
            with open(output_file, 'a') as out:
                json.dump(match.groupdict(), out)
                out.write('\n')
