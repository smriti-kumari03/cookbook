FROM continuumio/miniconda3:latest
ENV LANG=C.UTF-8 LC_ALL=C.UTF-8

RUN apt-get update
RUN apt-get upgrade -y
RUN apt-get install curl -y
RUN curl -sL https://deb.nodesource.com/setup_18.x | bash - && apt-get install -y nodejs

RUN mkdir -p /backend
RUN mkdir -p /scripts
RUN mkdir -p /static-files
RUN mkdir -p /media-files
#RUN mkdir -p /frontend

COPY ./scripts /scripts
COPY ./backend/requirements.yml /backend/requirements.yml
RUN chmod +x ./scripts


RUN /opt/conda/bin/conda env create -f /backend/requirements.yml
ENV PATH /opt/conda/envs/g2-cookbook/bin:$PATH
ENV PYTHONDONTWRITEBYTECODE=1
RUN echo "source activate g2-motion-backend">~/.bashrc

WORKDIR /frontend
COPY ./frontend/package.json /frontend/
COPY ./frontend/package-lock.json /frontend/
RUN npm install
RUN npm install react-router-dom
COPY ./frontend /frontend
RUN npm run build

COPY ./backend /backend

WORKDIR /backend