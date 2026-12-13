#!/usr/bin/env bash

npm install

if [ ! -f .env.local ]; then
  cp .env.example .env.local
  printf "\nCreated .env.local. Add your DZ_API_KEY to it.\n"
fi
