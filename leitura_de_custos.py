import json
from datetime import datetime

# Carregar dados do JSON
try:
    with open("db/dados.json", "r", encoding="utf-8") as f:
        materiais = json.load(f)
except FileNotFoundError:
    print("Arquivo 'dados.json' não encontrado.")
    materiais = []
except json.JSONDecodeError:
    print("Erro ao decodificar o arquivo JSON.")
    materiais = []

# Geração do relatório
report_lines = [
    "RELATÓRIO DE MATERIAIS - EngEasy",
    f"Data: {datetime.now().strftime('%d/%m/%Y %H:%M')}",
    "-" * 50
]

if materiais:
    for item in materiais:
        linha = f"ID: {item.get('id', 'N/A')}\nNome: {item.get('nome', 'N/A')}\nUnidade: {item.get('unidade', 'N/A')}\nPreço: R$ {item.get('preco', 0):.2f}\n"
        report_lines.append(linha)
        report_lines.append("-" * 50)
else:
    report_lines.append("Nenhum material encontrado no banco de dados.")

# Unir em uma única string final
relatorio_final = "\n".join(report_lines)

# Salvar como arquivo TXT (opcional)
with open("relatorio_de_materiais.txt", "w", encoding="utf-8") as f:
    f.write(relatorio_final)

print(relatorio_final)