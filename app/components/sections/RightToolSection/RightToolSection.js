import Image from "next/image";
import RightToolItem from "./RightToolItem/RightToolItem";
import { rightToolItems } from "../../../data/shared/rightToolData";
import styles from "./RightToolSection.module.scss";


export default function RightToolSection() {
  return (
    <section 
      className={`right-tool right-tool-section ${styles.rightToolSection} ${styles.rightTool}`}
    >
      <div className="container-fluid">
        <h2 className={`h2 ${styles.sectionTitle}`}>The Right Tool for the Job</h2>
        <div className={`${styles.subtitle1} ${styles.blackText}`}>
          5 Insights into the Science + Art behind the Kelley Blue Book<sup>®</sup> Price Advisor
        </div>
        <div className={styles.rightToolImgContainer}>
                <Image src="/keys-01.png" alt="" className={styles.rightToolImg} width={400} height={300} />
              </div>

        <div className={styles.rightToolItems}>
          <div className="row g-0">
        
            <div className="col-lg-4">
              <RightToolItem item={rightToolItems[0]} />
              <RightToolItem item={rightToolItems[3]} />
            </div>

         
            <div className="col-lg-4">
            <RightToolItem item={rightToolItems[1]} style={{paddingBottom: 0}} />
            </div>

         
            <div className="col-lg-4">
            <RightToolItem item={rightToolItems[2]} />
            <RightToolItem item={rightToolItems[5]} />
            </div>

       
            <div className="col-lg-3">
              
            </div>

     
            <div className="col-lg-6">
            <RightToolItem item={rightToolItems[4]} />
            </div>

         
            <div className="col-lg-3">
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
