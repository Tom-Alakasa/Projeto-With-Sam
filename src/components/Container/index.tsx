import type React from "react";
import "./container.css";

type ContainerChildren = {
  children: React.ReactNode;
};
export function Container({ children }: ContainerChildren) {
  return (
    <>
      <section id="container">
        <div className="container-content">
          {children}
        </div>
      </section>
    </>
  );
}
