.PHONY: all frontend backend native run test reset clean help

PORT ?= 8080
URL  := http://127.0.0.1:$(PORT)
DEPS ?= $(HOME)/.ura/deps
LIB  := $(CURDIR)/native

all: frontend backend

help:
	@echo "make          build frontend and backend"
	@echo "make run      build, then serve $(URL)"
	@echo "make test     build, then ura tests"
	@echo "make reset    drop database/booking.db, then run"
	@echo "make clean    remove app and frontend build"

native:
	$(MAKE) -C $(DEPS)/sqlite@0.0.1 native
	mkdir -p native
	cp -a $(DEPS)/sqlite@0.0.1/native/. native/

frontend:
	cd frontend && npm install && npm run build

backend: native
	URA_LIBC=$(LIB) LD_LIBRARY_PATH=$(LIB):$$LD_LIBRARY_PATH ura backend/app.ura

run: all
	@echo "open  $(URL)"
	@echo "docs  $(URL)/docs"
	LD_LIBRARY_PATH=$(LIB):$$LD_LIBRARY_PATH ./app

test: all
	URA_LIBC=$(LIB) LD_LIBRARY_PATH=$(LIB):$$LD_LIBRARY_PATH ura tests
	LD_LIBRARY_PATH=$(LIB):$$LD_LIBRARY_PATH ./check

reset:
	rm -f database/booking.db database/booking.db-wal database/booking.db-shm
	$(MAKE) run

clean:
	rm -f app check
	rm -rf frontend/out frontend/.ura/main.js
