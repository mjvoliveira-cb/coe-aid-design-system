# Project ...

## Scope

This project...

## Project structure

```
data/
 ├── raw/              # Raw Data (não versionados)
 └── processed/        # Agregated Data (Parquet)

src/
 ├── .../
 └── models_daily/
```

---

## Data

Files in `data/raw/` **are not versioned** due to dimension.

to execute the project they need to be added to:

```
data/raw/
```

Necessary files:

- ...

---

# Title

## Goal

Goal of the project

## Data

...

## Metodologia

- Model: 
- Sazonalidade: 12 meses
- Modelação individual por centro
- Comparação com baseline e SARIMA

## Validação

Backtesting one-step-ahead:

- Treino até penúltimo mês
- Previsão do último mês observado

### Metrics

- MAE  
- RMSE  
- WAPE  

Erro médio observado: **~2–3% do volume mensal por centro**

## Outputs

- `forecast_monthly_all_centers.parquet`
- Gráficos histórico vs previsão
- Métricas agregadas por centro

## Execution

```bash
python src/models_monthly/backtest_all_centers.py
```

---

...

---

# Performance comparison

| Granularidade | Horizonte | WAPE Médio | Utilização |
|--------------|------------|------------|------------|
| Mensal       | 12 meses   | ~2–3%      | Estratégico |
| Semanal      | 2 meses    | ~6%        | Tático |
| Diário       | 2 semanas  | ~12–13%    | Operacional |

A granularidade diária apresenta maior volatilidade, mas mantém erro controlado para suporte a decisões de curto prazo.

---

# Dependencies

- Python 3.10+
- pandas
- numpy
- scikit-learn
- statsmodels
- matplotlib
- pyarrow (para Parquet)

Instalação recomendada:

```bash
pip install -r requirements.txt
```

---

# Limitations

- Modelo univariado no nível mensal
- Eventos operacionais extraordinários não estruturados não são diretamente previsíveis
- Dependência da qualidade e consistência dos registos históricos
- Sensibilidade do modelo diário a dias atípicos (ex.: encerramentos excecionais)

---

# Future evolution

- Integração de variáveis exógenas adicionais (campanhas, capacidade, encerramentos programados)
- Monitorização automática de drift
- API para consulta interativa por centro
- Automação de pipelines de treino e forecast

---

# Conclusion

O projeto demonstra robustez na previsão multi-nível da procura, permitindo transformar dados históricos em suporte estruturado à decisão estratégica, tática e operacional.
