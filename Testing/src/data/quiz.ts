import type { QuizQuestion } from '@/types'

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'sql-1',
    category: 'SQL',
    question: 'What is the difference between WHERE and HAVING?',
    answer:
      'WHERE filters rows before aggregation (GROUP BY), while HAVING filters groups after aggregation. HAVING is used with aggregate functions like SUM(), COUNT(), AVG(). WHERE operates on individual rows; HAVING operates on grouped results.',
  },
  {
    id: 'sql-2',
    category: 'SQL',
    question: 'Explain Window Functions.',
    answer:
      'Window functions perform calculations across a set of rows related to the current row without collapsing them into a single output. Examples include ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD(), and SUM() OVER(). They use the OVER() clause with PARTITION BY and ORDER BY to define the window.',
  },
  {
    id: 'sql-3',
    category: 'SQL',
    question: 'How would you remove duplicates from a table?',
    answer:
      'Use a CTE with ROW_NUMBER() partitioned by the columns that define uniqueness, then DELETE rows where row_number > 1. Alternatively, SELECT DISTINCT into a new table, or use GROUP BY with aggregate functions. In modern warehouses, MERGE statements can also deduplicate during ingestion.',
  },
  {
    id: 'sql-4',
    category: 'SQL',
    question: 'What is a CTE?',
    answer:
      'A Common Table Expression (CTE) is a temporary named result set defined with the WITH clause. It exists only for the duration of the query, improves readability for complex queries, enables recursion for hierarchical data, and can be referenced multiple times within the same statement.',
  },
  {
    id: 'sql-5',
    category: 'SQL',
    question: 'Explain Indexes and their types.',
    answer:
      'Indexes are database structures that speed up data retrieval. Types include: Clustered (determines physical order of rows, one per table), Non-Clustered (separate structure pointing to rows), Unique (enforces uniqueness), Composite (multiple columns), and Filtered (partial index). They improve SELECT performance at the cost of slower INSERT/UPDATE/DELETE operations.',
  },
  {
    id: 'python-1',
    category: 'Python',
    question: 'What is the difference between a List and a Tuple?',
    answer:
      'Lists are mutable (can be modified after creation), use square brackets [], and have overhead for mutability. Tuples are immutable (cannot be changed), use parentheses (), are hashable (can be dictionary keys), and are more memory-efficient. Tuples should be used for fixed collections; lists for dynamic data.',
  },
  {
    id: 'python-2',
    category: 'Python',
    question: 'What is a Generator?',
    answer:
      'A Generator is a function that uses yield instead of return to produce a sequence of values lazily. It maintains state between calls, produces one value at a time, and is memory-efficient for large datasets since it does not store all values in memory simultaneously. Generators implement the iterator protocol.',
  },
  {
    id: 'python-3',
    category: 'Python',
    question: 'Explain Decorators.',
    answer:
      'Decorators are functions that modify or enhance the behavior of other functions or methods without changing their source code. They use the @decorator_name syntax, wrap the original function, and are commonly used for logging, timing, access control, caching, and input validation. They leverage closures and first-class functions in Python.',
  },
  {
    id: 'python-4',
    category: 'Python',
    question: 'What is Pandas?',
    answer:
      'Pandas is a Python library for data manipulation and analysis. It provides two primary data structures: Series (1D labeled array) and DataFrame (2D labeled table). Key features include reading/writing various file formats (CSV, Excel, SQL, Parquet), data cleaning, merging/joining, grouping, time series analysis, and integration with NumPy, Matplotlib, and scikit-learn.',
  },
  {
    id: 'python-5',
    category: 'Python',
    question: 'How do you optimize performance with large datasets?',
    answer:
      'Use chunked reading with pd.read_csv(chunksize=N). Leverage vectorized operations instead of loops. Use appropriate dtypes (category, int8/float32). Leverage Dask or Polars for out-of-core processing. Use .itertuples() or .apply() carefully. Consider SQL-based filtering before loading into Pandas. Use PyArrow backend for faster I/O.',
  },
  {
    id: 'de-1',
    category: 'Data Engineering',
    question: 'ETL vs ELT — what is the difference?',
    answer:
      'ETL (Extract, Transform, Load) transforms data before loading into the target system — common in traditional data warehouses. ELT (Extract, Load, Transform) loads raw data first, then transforms within the target system — ideal for cloud data warehouses like Snowflake, BigQuery, and data lakes. ELT leverages the target system\'s compute power and preserves raw data.',
  },
  {
    id: 'de-2',
    category: 'Data Engineering',
    question: 'Star Schema vs Snowflake Schema?',
    answer:
      'Star Schema: Central fact table surrounded by denormalized dimension tables. Simple queries, fewer joins, faster performance. Snowflake Schema: Normalized dimension tables split into multiple related tables. Reduces redundancy, saves storage, but requires more joins and complex queries. Star is preferred for analytics; Snowflake for normalized OLTP systems.',
  },
  {
    id: 'de-3',
    category: 'Data Engineering',
    question: 'What is a Data Lake?',
    answer:
      'A Data Lake is a centralized repository that stores structured, semi-structured, and unstructured data at any scale in its raw format. Unlike data warehouses, data lakes use schema-on-read, support diverse file formats (Parquet, Avro, JSON, CSV), and are built on low-cost object storage (Azure Data Lake, AWS S3). They enable advanced analytics, ML, and data science workloads.',
  },
  {
    id: 'de-4',
    category: 'Data Engineering',
    question: 'What is Delta Lake?',
    answer:
      'Delta Lake is an open-source storage layer that brings ACID transactions, scalable metadata handling, and data versioning to data lakes. Built on top of Parquet, it provides time travel (data versioning), schema enforcement, schema evolution, upserts/deletes (MERGE), and unified batch/streaming processing. It is the foundation of the Lakehouse architecture.',
  },
  {
    id: 'de-5',
    category: 'Data Engineering',
    question: 'Explain Slowly Changing Dimensions (SCDs).',
    answer:
      'SCDs manage dimension data that changes slowly over time: Type 0 (retain original), Type 1 (overwrite — no history), Type 2 (add new row with effective dates — tracks full history), Type 3 (add previous value column — limited history), Type 4 (history table), Type 6 (hybrid combining 1, 2, and 3). Type 2 is most common in data warehousing.',
  },
  {
    id: 'databricks-1',
    category: 'Databricks',
    question: 'What is Unity Catalog?',
    answer:
      'Unity Catalog is Databricks\' unified governance solution for data and AI. It provides centralized access control, data lineage tracking, data discovery, and auditing across all workspaces. It implements a three-level namespace (catalog.schema.table), supports fine-grained access controls, and integrates with Delta Lake for ACID-compliant governance.',
  },
  {
    id: 'databricks-2',
    category: 'Databricks',
    question: 'What are Delta Tables?',
    answer:
      'Delta Tables are tables backed by Delta Lake format in Databricks. They support ACID transactions, time travel (version history), schema enforcement/evolution, MERGE/UPSERT operations, OPTIMIZE for file compaction, VACUUM for cleanup, and are queryable via Spark SQL and DataFrame APIs. They form the core of the Lakehouse paradigm.',
  },
  {
    id: 'databricks-3',
    category: 'Databricks',
    question: 'Explain Medallion Architecture.',
    answer:
      'Medallion Architecture organizes data into Bronze (raw/ingested data as-is), Silver (cleaned/validated/deduplicated data), and Gold (aggregated/business-level views ready for analytics/ML). Each layer progressively refines data quality. Bronze preserves raw data lineage, Silver applies business rules, and Gold serves consumption use cases.',
  },
  {
    id: 'databricks-4',
    category: 'Databricks',
    question: 'What is Auto Loader?',
    answer:
      'Auto Loader is Databricks\' incremental data ingestion tool that automatically processes new files as they arrive in cloud storage (S3, ADLS). It uses structured streaming, supports schema inference and evolution, handles exactly-once processing, and efficiently discovers new files using cloud-native notification services rather than directory listing.',
  },
  {
    id: 'databricks-5',
    category: 'Databricks',
    question: 'What are key Spark optimization techniques?',
    answer:
      'Use broadcast joins for small tables, partition pruning, predicate pushdown, Z-ORDER indexing, OPTIMIZE for file compaction, appropriate partitioning (avoid skew), caching/persisting intermediate results, using Photon engine, adaptive query execution (AQE), minimizing shuffles, choosing right file sizes (128MB-256MB Parquet), and bucketing for join-heavy workloads.',
  },
]
