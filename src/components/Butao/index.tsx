import React from "react";

type butaoProps = {
  texto: string;
  icon?: React.ReactNode;
};

export function Butao(props: butaoProps) {
  return (
    <>
      <a href="#download" className="btn-download">
        {props.texto}
        {props.icon}
      </a>
    </>
  );
}
