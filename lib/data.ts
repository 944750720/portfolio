import React from "react";
import { FaLaptopCode } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import techbase from "@/public/tech-base.png";
import opensearch from "@/public/opensearch.png";
import rakuten from "@/public/rakuten.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
] as const;

export const experiencesData = [
  {
    title: "South China University of Technology, Bachelor's degree in Electrical Engineering",
    location: "Guangzhou, China",
    description:
      "I graduated from South China University of Technology with a Bachelor’s degree in Electrical Engineering.",
    icon: React.createElement(LuGraduationCap),
    date: "2016.09 - 2020.07",
  },
  {
    title: "The University of Tokyo, Master's degree in EEIS",
    location: "Tokyo, Japan",
    description:
      "I finished my research about radar and unsupervised machine learning at The University of Tokyo for a Master's degree in Electrical Engineering and Information Systems (EEIS).",
    icon: React.createElement(LuGraduationCap),
    date: "2022.10 - 2024.09",
  },
  {
    title: "Software Engineer Intern",
    location: "Tokyo, Japan",
    description:
      "I participated in short-term internships at 楽天グループ and 日本コントロールシステム株式会社, among others. From 2023.11, I worked as a long-term AI Software Engineer intern at 株式会社クウゼン, crawling websites, PDFs and text files to expand an LLM knowledge base, and automating weekly Notion ingestion with AWS S3, Lambda and EventBridge.",
    icon: React.createElement(FaLaptopCode),
    date: "2022.10 - 2024.10",
  },
  {
    title: "AI Software Engineer Intern",
    location: "Tokyo, Japan",
    description:
      "At 株式会社IGSA, I built a RAG chatbot with LangChain that combines BM25 and vector search, reaching over 90% Recall@10 for error code retrieval. At 株式会社ケミカン, I introduced schema-constrained LLM outputs and an error-feedback retry mechanism with Pydantic, making structured extraction for LLM-based OCR more accurate and stable.",
    icon: React.createElement(FaLaptopCode),
    date: "2024.10 - 2025.03",
  },
  {
    title: "Full-Stack Engineer",
    location: "Tokyo, Japan",
    description:
      "At 株式会社pluszero, I developed core modules and permission management for an enterprise management system with React and GraphQL, and built a chatbot demo with FastAPI and React. Concurrently, I worked part-time at 株式会社ケミカン on FastAPI and BigQuery APIs, multilingual extraction prompts, and Terraform and Cloud Run deployments.",
    icon: React.createElement(FaLaptopCode),
    date: "2025.04 - 2026.04",
  },
  {
    title: "AI Software Engineer",
    location: "Tokyo, Japan",
    description:
      "I joined 株式会社ケミカン full-time and led core features of an AI pipeline that extracts structured data from Safety Data Sheets (SDS). I built a dataset monitoring system with Langfuse to ensure LLM output quality, and contributed a bug-fix PR to its official repository. I also established an AI-assisted development workflow centered on code review.",
    icon: React.createElement(FaLaptopCode),
    date: "2026.04 - 2026.10",
  },
  {
    title: "AI Agent Engineer",
    location: "Shenzhen, China",
    description:
      "I joined Longbridge Securities (长桥证券) as an AI Agent Engineer, building agentic AI for fintech across the full stack with Python, Go and TypeScript.",
    icon: React.createElement(FaLaptopCode),
    date: "2026.11 - present",
  },
] as const;

export const projectsData = [
  {
    title: "Tech-Base machine learning event",
    description:
      "I participated in a machine learning event organized by Tech-Base. I made a CNN model to classify images of different types of pens and pencils to hopefully help stuffs in Itoya-Ginza to classify them.",
    tags: ["Python", "CNN", "Tensorflow"],
    imageUrl: techbase,
    href: "https://drive.google.com/drive/folders/1V0A1wjqekTevNae-kVwVn1kpBMmTPlbv?app_name=iphone_app",
  },
  {
    title: "Search similar context by OpenSearch and LangChain",
    description:
      "I made a search program using OpenSearch and LangChain to search similar context from a large document, with the help of LLM.",
    tags: ["Python", "OpenSearch", "LangChain", "OpenAI"],
    imageUrl: opensearch,
    href: "https://github.com/944750720/Search_similar_context_by_Opensearch_and_Langchian",
  },
  {
    title: "Rakuten internship",
    description:
      "I participated in an internship at Rakuten. I implemented the API of adding coupon information for businesses and searching for stores that are offering discounts on food items and the details of discounted food items by food type and store name using SQLite and Django Rest Framework.",
    tags: ["Python", "Django", "React.js", "SQLite"],
    imageUrl: rakuten,
    href: "https://github.com/944750720/intern",
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind",
  "Linaria",
  "Framer Motion",
  "Jotai",
  "Antd",
  "Python",
  "Go",
  "FastAPI",
  "GraphQL",
  "REST API",
  "OAuth",
  "SQLAlchemy",
  "Alembic",
  "Atlas",
  "Drizzle ORM",
  "Crawler",
  "NumPy",
  "unittest",
  "Pytest",
  "Vitest",
  "PostgreSQL",
  "OpenSearch",
  "BigQuery",
  "dbt",
  "Dagster",
  "GitHub Actions",
  "CI/CD",
  "Docker",
  "Terraform",
  "Nginx",
  "AWS",
  "GCP",
  "Azure",
  "Agentic AI",
  "LangChain",
  "RAG",
  "LLMOps",
  "Langfuse",
  "Vertex AI",
  "Azure AI Foundry",
  "Claude Code",
  "Cursor",
] as const;
