#### Два сценария запуска
Сразу во время теста:
```bash
jmeter -n -t test.jmx -l result.jtl -e -o report_folder
```

Уже после теста, из готового файла результатов:
```bash 
jmeter -g result.jtl -o report_folder 
```
