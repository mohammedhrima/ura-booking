.PHONY: all frontend backend run test reset clean help

PORT ?= 8080
URL  := http://127.0.0.1:$(PORT)

all: frontend backend

help:
	@echo "make          build frontend and backend"
	@echo "make run      build, then serve $(URL)"
	@echo "make test     build, then ura tests"
	@echo "make reset    drop database/booking.db, then run"
	@echo "make clean    remove app and frontend build"

frontend:
	cd frontend && npm install && npm run build

backend:
	ura backend/app.ura

run: all
	./app

test: all
	ura tests
	./check

reset:
	rm -f database/booking.db database/booking.db-wal database/booking.db-shm
	$(MAKE) run

clean:
	rm -f app check
	rm -rf frontend/out frontend/.ura/main.js
