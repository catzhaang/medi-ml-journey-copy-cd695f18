// All module content and questions centralized here

export const MODULES = {
  modalities: {
    id: "modalities",
    title: "Medical Image Modalities",
    subtitle: "Identify different types of medical imaging technologies",
    icon: "Scan",
    color: "from-emerald-600 to-emerald-700",
    accentColor: "emerald",
    badgeId: "modalities_perfect",
    badgeName: "Imaging Expert",
    badgeIcon: "🔬",
    pointsPerQuestion: 20,
    useInlineFormat: true,
    content: [
      {
        type: "inline_lecture",
        title: "Medical Image Modalities",
        sections: [
          {
            type: "text",
            subtitle: "Introduction",
            content: `Medical imaging is the backbone of modern diagnostics. Different imaging modalities provide different types of information about the body, and choosing the right modality depends on what clinicians need to see. Each modality has unique strengths: some excel at showing bone structure, others reveal metabolic activity, and some can capture brain function in real time.`
          },
          {
            type: "text",
            subtitle: "CT Scans (Computed Tomography)",
            image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e8c480239e67a607d5019/e3132e847_2e630e246_CT-abdomen-400x267.jpg",
            content: `**CT scans** use X-rays taken from multiple angles and computer processing to create cross-sectional images of bones, blood vessels, and soft tissues.

**How it works:**
An X-ray tube rotates around the patient, capturing hundreds of images that are reconstructed into "slices"

**Best for:**
Bone fractures, tumors, internal bleeding, lung diseases

**Key feature:**
Fast acquisition time — critical for emergency medicine

**Limitation:**
Uses ionizing radiation; repeated scans increase cancer risk`
          },
          {
            type: "question",
            id: "q1",
            question: "A patient arrives in the ER after a car accident. The doctor suspects internal bleeding and a fractured pelvis. Which imaging modality would most likely be ordered first?",
            options: ["MRI", "CT Scan", "PET Scan", "Ultrasound"],
            correctIndex: 1,
            explanation: "CT scans are the go-to for emergency trauma cases — they're fast and excellent at showing bone fractures and internal bleeding simultaneously."
          },
          {
            type: "text",
            subtitle: "MRI (Magnetic Resonance Imaging)",
            image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e8c480239e67a607d5019/ecf8dcf8e_5e0456dce_MRI_of_Human_Brain.jpg",
            content: `**MRI** uses strong magnetic fields and radio waves to generate detailed images of organs and tissues.

**How it works:**
Hydrogen atoms in the body align with a magnetic field; radiofrequency pulses knock them out of alignment, and the signal they emit as they realign creates the image

**Best for:**
Soft tissue contrast — brain, spinal cord, joints, muscles

**Key feature:**
No ionizing radiation; superior soft tissue detail

**Limitation:**
Expensive, time-consuming (30-60 min), noisy, contraindicated with some metal implants`
          },
          {
            type: "text",
            subtitle: "fMRI (Functional MRI)",
            image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e8c480239e67a607d5019/beb148a6f_6160dd6cf_FMRI-brain-scan-1296x728-header-1024x575.jpg",
            content: `**fMRI** is a specialized form of MRI that measures brain activity by detecting changes in blood oxygenation (the BOLD signal).

**How it works:**
Active brain regions consume more oxygen → blood flow increases → fMRI detects changes in the ratio of oxygenated vs. deoxygenated hemoglobin

**Best for:**
Mapping brain function, pre-surgical planning, neuroscience research

**Key difference from standard MRI:**
Shows brain *activity* over time, not just structure`
          },
          {
            type: "question",
            id: "q2",
            question: "What does fMRI measure that standard MRI does not?",
            options: [
              "Bone density changes over time",
              "Blood oxygenation changes related to brain activity",
              "Metabolic rate of glucose consumption",
              "Electrical signals from neurons directly"
            ],
            correctIndex: 1,
            explanation: "fMRI detects the BOLD (Blood-Oxygen-Level-Dependent) signal — changes in blood oxygenation that correlate with neural activity. It doesn't measure electrical activity directly."
          },
          {
            type: "text",
            subtitle: "PET Scans (Positron Emission Tomography)",
            image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e8c480239e67a607d5019/118b65daf_4080df7e0_F1large.jpg",
            content: `**PET scans** detect metabolic activity using radioactive tracers (usually FDG — a radioactive glucose analog).

**How it works:**
The tracer is injected and accumulates in metabolically active areas. It emits positrons that collide with electrons, producing gamma rays detected by the scanner

**Best for:**
Cancer detection (tumors are metabolically active), cardiac viability, neurological disorders (Alzheimer's)

**Key feature:**
Shows *functional/metabolic* information, not just anatomy

**Often combined with:**
CT (PET/CT) for both metabolic and anatomical data`
          },
          {
            type: "question",
            id: "q3",
            question: "Why do cancer cells typically appear as 'hot spots' on a PET scan?",
            options: [
              "Cancer cells are denser than normal tissue",
              "Cancer cells have a higher metabolic rate and absorb more tracer",
              "Cancer cells reflect more radio waves",
              "Cancer cells contain more hydrogen atoms"
            ],
            correctIndex: 1,
            explanation: "Cancer cells are highly metabolically active — they consume glucose at a much higher rate than normal cells, so they absorb more of the FDG tracer and 'light up' on PET scans."
          },
          {
            type: "text",
            subtitle: "Ultrasound",
            image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e8c480239e67a607d5019/3e5c77de0_e558ea464_images-2.jpeg",
            content: `**Ultrasound** uses high-frequency sound waves to produce real-time images.

**Best for:**
Pregnancy monitoring, cardiac imaging (echocardiography), guided biopsies

**Advantages:**
No radiation, portable, real-time, inexpensive`
          },
          {
            type: "question",
            id: "q4",
            question: "A pregnant patient needs imaging to check fetal development. Which modality is safest and most commonly used?",
            options: ["CT Scan", "X-Ray", "Ultrasound", "PET Scan"],
            correctIndex: 2,
            explanation: "Ultrasound uses sound waves — no ionizing radiation — making it the safest choice for fetal imaging. It also provides real-time images, allowing clinicians to observe fetal movement and heartbeat."
          },
          {
            type: "text",
            subtitle: "X-Ray (Radiography)",
            image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e8c480239e67a607d5019/ea34f3691_4f5f09871_bd64cf28-498e-44df-be77-3e74cd079783-featured-49f3a3c3ecd5bdb5a10037c1b80de2ffjpgcopy.jpg",
            content: `**X-Ray (Radiography)** is the oldest and most common imaging modality.

**Best for:**
Bone fractures, chest imaging, dental exams

**Limitation:**
2D projection of 3D structures; limited soft tissue contrast

Each modality fills a unique niche. Modern medicine often uses **multimodal imaging** — combining two or more modalities for comprehensive diagnosis.`
          },
          {
            type: "question",
            id: "q5",
            question: "Which imaging modality produced this scan?",
            image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e8c480239e67a607d5019/e3132e847_2e630e246_CT-abdomen-400x267.jpg",
            options: ["MRI", "CT Scan", "PET Scan", "Ultrasound"],
            correctIndex: 1,
            explanation: "This is a CT scan — you can see the characteristic cross-sectional 'slice' view with excellent bone and soft tissue detail. The grayscale appearance and clear delineation of anatomical structures are hallmarks of CT imaging."
          },
          {
            type: "question",
            id: "q6",
            question: "What type of scan is shown here?",
            image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/698e8c480239e67a607d5019/beb148a6f_6160dd6cf_FMRI-brain-scan-1296x728-header-1024x575.jpg",
            options: ["Standard MRI", "fMRI", "PET Scan", "X-Ray"],
            correctIndex: 1,
            explanation: "This is an fMRI scan — the colored regions indicate brain activity (BOLD signal). Unlike standard MRI which only shows anatomy, fMRI reveals which brain areas are metabolically active."
          }
        ]
      }
    ]
  },
  robotics: {
    id: "robotics",
    title: "ML in Surgical Robotics",
    subtitle: "Explore how machine learning guides robotic-assisted surgery",
    icon: "Bot",
    color: "from-green-700 to-green-800",
    accentColor: "green",
    badgeId: "robotics_perfect",
    badgeName: "Robo-Surgeon",
    badgeIcon: "🤖",
    pointsPerQuestion: 20,
    useInlineFormat: true,
    content: [
      {
        type: "inline_lecture",
        title: "ML in Surgical Robotics",
        sections: [
          {
            type: "text",
            subtitle: "ML Meets the Operating Room",
            content: `Machine learning is transforming surgical robotics, enabling superhuman precision in procedures that once relied entirely on a surgeon's hand. One breakthrough area is **spine surgery** — specifically, pedicle screw placement. Pedicle screws anchor rods to the spine to correct deformities or stabilize fractures. Misplacement can damage nerves or blood vessels.`
          },
          {
            type: "text",
            subtitle: "Pedicle Screw Placement",
            content: `**The Challenge:** Pedicle screws must pass through a narrow bony corridor (the pedicle) in each vertebra. The margin for error is only 1-2mm.

**Traditional approach:**
Surgeon uses fluoroscopy (live X-ray) and anatomical landmarks

**Robot-assisted approach:**
ML algorithms analyze pre-operative CT scans to plan optimal screw trajectories. During surgery, the robot guides instruments along these planned paths

**Key ML Techniques Used**

**Image segmentation** — automatically identifying vertebrae boundaries in CT scans

**Path planning algorithms** — computing optimal screw angle and depth

**Real-time registration** — matching the surgical field to pre-operative images`
          },
          {
            type: "question",
            id: "q1",
            question: "Why is ML-guided pedicle screw placement particularly valuable compared to freehand techniques?",
            options: [
              "It eliminates the need for a surgeon entirely",
              "It provides sub-millimeter accuracy in a procedure where the margin for error is only 1-2mm",
              "It makes the surgery free of any imaging requirements",
              "It allows screws to be placed without any pre-operative planning"
            ],
            correctIndex: 1,
            explanation: "The pedicle corridor is extremely narrow (1-2mm margin). ML-guided robots can achieve sub-millimeter accuracy, significantly reducing the risk of screw misplacement and nerve damage."
          },
          {
            type: "text",
            subtitle: "How the Robot 'Sees'",
            content: `Surgical robots use a pipeline of ML models to understand anatomy:

**1. Pre-operative Planning**

• CT scan is segmented using deep learning (usually a U-Net architecture)
• Each vertebra is identified and labeled automatically  
• Optimal screw trajectories are computed based on bone density and pedicle geometry

**2. Intra-operative Navigation**

• The robot registers the patient's physical position to the pre-op CT
• Real-time feedback adjusts for patient movement
• Force sensors detect if the drill deviates from planned trajectory

**3. Verification**

• Post-placement imaging confirms screw position
• ML models evaluate placement accuracy automatically`
          },
          {
            type: "question",
            id: "q2",
            question: "What is the primary role of image segmentation in robotic spine surgery?",
            options: [
              "To color-code the surgical video for the surgeon",
              "To automatically identify and outline vertebrae boundaries in CT scans for planning",
              "To remove noise from ultrasound images",
              "To compress medical images for storage"
            ],
            correctIndex: 1,
            explanation: "Image segmentation automatically delineates each vertebra's boundaries in the CT scan, which is essential for the robot to understand the anatomy and plan safe screw trajectories."
          },
          {
            type: "text",
            subtitle: "Beyond Spine Surgery",
            content: `ML-powered surgical robotics extends far beyond spine surgery:

**Orthopedic joint replacement** — robots mill bone to exact specifications for implant fit

**Neurosurgery** — ML guides stereotactic procedures with sub-millimeter precision

**Cardiac surgery** — robotic systems compensate for heart motion in real-time

**Ophthalmology** — micro-surgical robots perform retinal procedures beyond human dexterity

**The common thread:** ML enables robots to *perceive* anatomy through imaging, *plan* optimal interventions, and *adapt* in real-time during surgery.`
          },
          {
            type: "question",
            id: "q3",
            question: "During robotic surgery, 'registration' refers to:",
            options: [
              "Signing the patient in at the hospital front desk",
              "Matching the patient's physical position to pre-operative imaging data",
              "Registering the surgical robot with the manufacturer",
              "Recording the surgery for medical records"
            ],
            correctIndex: 1,
            explanation: "Registration is the critical process of aligning the patient's real-world anatomy with their pre-operative CT scan, so the robot knows exactly where to operate."
          },
          {
            type: "text",
            subtitle: "Accuracy Comparison",
            content: `Studies consistently show ML-guided robotic systems outperform freehand techniques. Specifically, screw accuracy for robot-assisted procedures was **<span class="text-emerald-500 font-bold">95-99%</span>** vs. freehand which was **85-90%**. Average deviation was **<span class="text-emerald-500 font-bold">0.5-1.5mm</span>** for robots vs. **2-4mm** for freehand techniques, and revision rates were **<span class="text-emerald-500 font-bold">1-2%</span>** for robot-assisted vs. **5-8%** for freehand.

However, robotic systems aren't perfect:

• They require extensive pre-operative imaging
• Equipment is expensive ($500K-$1.5M per system)
• Surgeons need specialized training  
• Soft tissue deformation during surgery can challenge registration

The goal isn't to replace surgeons, but to **augment** their capabilities — combining human judgment with machine precision.`
          },
          {
            type: "question",
            id: "q4",
            question: "What is one major limitation of current surgical robotic systems?",
            options: [
              "They cannot process any type of medical image",
              "They are too slow to be used in any real surgery",
              "Soft tissue deformation during surgery can challenge the accuracy of registration",
              "They can only be used for spine surgery"
            ],
            correctIndex: 2,
            explanation: "When soft tissues shift or deform during surgery (which they inevitably do), the registration between pre-op imaging and real anatomy can become less accurate — this remains an active area of research."
          },
          {
            type: "question",
            id: "q5",
            question: "The primary goal of ML in surgical robotics is to:",
            options: [
              "Completely replace human surgeons",
              "Make surgery cheaper by eliminating imaging",
              "Augment surgeon capabilities with machine precision and real-time guidance",
              "Allow patients to perform surgery on themselves"
            ],
            correctIndex: 2,
            explanation: "ML-powered surgical robots are designed to augment — not replace — surgeons. They combine the surgeon's judgment and experience with the robot's precision and tireless consistency."
          }
        ]
      }
    ]
  },
  classification: {
    id: "classification",
    title: "ML Classification & Segmentation",
    subtitle: "Understand how AI models analyze medical images",
    icon: "Brain",
    color: "from-lime-600 to-lime-700",
    accentColor: "lime",
    badgeId: "classification_perfect",
    badgeName: "Algorithm Ace",
    badgeIcon: "🧠",
    pointsPerQuestion: 20,
    useInlineFormat: true,
    content: [
      {
        type: "inline_lecture",
        title: "ML Classification & Segmentation",
        sections: [
          {
            type: "text",
            subtitle: "Classification vs. Segmentation",
            content: `Two fundamental tasks in medical image AI:

**Classification:** Assigning a label to an entire image

• "Is this chest X-ray normal or abnormal?"
• "Does this skin lesion show melanoma?"
• Output: A category label (+ confidence score)

**Segmentation:** Labeling every pixel/voxel in an image

• "Outline the tumor boundary in this brain MRI"
• "Highlight all lung nodules in this CT scan"
• Output: A pixel-wise mask showing where each structure is

Both tasks use deep learning, but the architectures and training data differ significantly.`
          },
          {
            type: "question",
            id: "q1",
            question: "A radiologist needs an AI tool that outlines the exact boundary of a liver tumor in a CT scan. Is this a classification or segmentation task?",
            options: [
              "Classification — it's labeling the image",
              "Segmentation — it requires pixel-level boundary delineation",
              "Neither — this requires unsupervised learning",
              "Both equally"
            ],
            correctIndex: 1,
            explanation: "Outlining exact tumor boundaries requires pixel-level labeling — that's segmentation. Classification would only tell you 'tumor present' or 'no tumor' without showing where."
          },
          {
            type: "text",
            subtitle: "Common Architectures",
            content: `**For Classification**

**ResNet** — uses skip connections to train very deep networks (50-152 layers). Widely used as a backbone for medical image classification

**VGG** — simple but effective architecture with small (3×3) convolutional filters

**DenseNet** — each layer connects to every other layer, encouraging feature reuse

**EfficientNet** — scales width, depth, and resolution uniformly for optimal performance

**For Segmentation**

**U-Net** — the gold standard for medical image segmentation. Encoder-decoder architecture with skip connections that preserve spatial detail

**Mask R-CNN** — extends object detection to include per-instance segmentation masks

**DeepLab** — uses atrous (dilated) convolutions for multi-scale segmentation

**Transfer Learning** is crucial: models pre-trained on ImageNet are fine-tuned on medical datasets, since medical data is scarce.`
          },
          {
            type: "question",
            id: "q2",
            question: "Which architecture is considered the 'gold standard' for medical image segmentation?",
            options: ["ResNet", "VGG-16", "U-Net", "AlexNet"],
            correctIndex: 2,
            explanation: "U-Net was specifically designed for biomedical image segmentation. Its encoder-decoder structure with skip connections excels at preserving fine spatial details crucial for medical images."
          },
          {
            type: "text",
            subtitle: "Supervised vs. Unsupervised Learning",
            content: `**Supervised Learning** (most common in medical imaging):

• Requires labeled training data (annotations by expert radiologists)
• The model learns to map images → labels/masks
• Examples: "This pixel is tumor," "This image shows pneumonia"
• **Challenge:** Annotations are expensive and time-consuming — a single CT volume can take hours to annotate

**Unsupervised Learning:**

• No labels required — the model finds patterns on its own
• Examples: Clustering similar images, anomaly detection, dimensionality reduction
• Useful when labeled data is scarce

**Semi-supervised & Self-supervised** approaches are gaining popularity:

• Train on a small labeled set + large unlabeled set
• Contrastive learning (e.g., SimCLR) learns useful representations without labels`
          },
          {
            type: "question",
            id: "q3",
            question: "Why is supervised learning challenging in medical imaging compared to general computer vision?",
            options: [
              "Medical images are always smaller than regular photos",
              "Expert annotations are expensive, time-consuming, and require domain expertise",
              "Supervised learning algorithms don't work on medical images",
              "Medical images cannot be converted to digital format"
            ],
            correctIndex: 1,
            explanation: "Labeling medical images requires trained radiologists or pathologists — each annotation can take minutes to hours. This makes large-scale supervised datasets extremely costly to create."
          },
          {
            type: "text",
            subtitle: "The ML Pipeline for Medical Imaging",
            content: `A typical workflow for building a medical image classifier:

**1. Data Collection**

Gather images from hospitals, public datasets, or collaborations

**2. Annotation**

Expert radiologists label images (diagnosis, regions of interest)

**3. Preprocessing**

Normalize intensity, resize, augment (rotate, flip, zoom)

**4. Model Selection**

Choose architecture (e.g., ResNet for classification, U-Net for segmentation)

**5. Training**

Usually with transfer learning from ImageNet pre-trained weights

**6. Validation**

Evaluate on held-out test set using metrics like accuracy, AUC, Dice coefficient

**7. Clinical Validation**

Test in real clinical settings before deployment

**Key metrics:**

• Classification: Accuracy, Sensitivity, Specificity, AUC-ROC
• Segmentation: Dice coefficient, IoU (Intersection over Union)`
          },
          {
            type: "question",
            id: "q4",
            question: "What is 'transfer learning' in the context of medical image AI?",
            options: [
              "Transferring patient data between hospitals",
              "Using a model pre-trained on a large general dataset (like ImageNet) and fine-tuning it on medical images",
              "Copying a model's predictions directly without any training",
              "Transferring images from one modality to another"
            ],
            correctIndex: 1,
            explanation: "Transfer learning leverages features learned from large general datasets (like ImageNet's millions of images) and adapts them for medical tasks — crucial when medical training data is limited."
          },
          {
            type: "question",
            id: "q5",
            question: "For evaluating a segmentation model that outlines tumors, which metric is most appropriate?",
            options: [
              "Simple accuracy (% correct)",
              "Dice coefficient (overlap between predicted and ground truth masks)",
              "Number of training epochs",
              "Model file size"
            ],
            correctIndex: 1,
            explanation: "The Dice coefficient measures the overlap between the model's predicted segmentation and the expert's ground truth — it's the standard metric for medical image segmentation tasks."
          }
        ]
      }
    ]
  },
  datasets: {
    id: "datasets",
    title: "Medical Image Datasets",
    subtitle: "Discover the challenges of data scarcity in medical AI",
    icon: "Database",
    color: "from-teal-600 to-teal-700",
    accentColor: "teal",
    badgeId: "datasets_perfect",
    badgeName: "Data Detective",
    badgeIcon: "🔍",
    pointsPerQuestion: 20,
    useInlineFormat: true,
    content: [
      {
        type: "inline_lecture",
        title: "Medical Image Datasets",
        sections: [
          {
            type: "text",
            subtitle: "The Data Scarcity Problem",
            content: `Unlike general computer vision (ImageNet has 14 million+ images), medical imaging faces a severe data shortage.

**Why?**

**Privacy regulations** — HIPAA, GDPR make sharing patient data extremely difficult

**Annotation cost** — Expert labeling requires radiologists ($300-500/hour)

**Rare diseases** — Some conditions have only hundreds of documented cases worldwide

**Institutional silos** — Hospitals rarely share data due to liability and competition

**Consent requirements** — Each image needs patient consent for research use

This scarcity is one of the biggest bottlenecks in medical AI development.`
          },
          {
            type: "text",
            subtitle: "Notable Public Datasets",
            content: `Despite the challenges, several landmark public datasets exist:

**CheXpert (Stanford)** — ~224,000 chest X-rays with 14 pathology labels. One of the largest chest X-ray datasets, but still tiny compared to ImageNet.

**MIMIC-CXR** — ~377,000 chest radiographs from Beth Israel Deaconess Medical Center. Paired with radiology reports.

**NIH ChestX-ray14** — ~112,000 frontal chest X-rays with 14 disease labels. An early landmark dataset, though label quality has been debated.

**BraTS (Brain Tumor Segmentation)** — ~2,000 brain MRI volumes for glioma segmentation. Used in an annual competition.

**ISIC (Skin Lesion)** — ~70,000+ dermoscopy images for skin cancer classification.

Notice the pattern: even the "large" medical datasets are orders of magnitude smaller than general vision datasets.`
          },
          {
            type: "question",
            id: "q1",
            question: "The CheXpert chest X-ray dataset from Stanford contains approximately how many images?",
            options: ["~2,000 images", "~25,000 images", "~224,000 images", "~5 million images"],
            correctIndex: 2,
            explanation: "CheXpert contains approximately 224,000 chest X-rays — large for medical imaging, but still just 1.6% the size of ImageNet's 14 million images!"
          },
          {
            type: "question",
            id: "q2",
            question: "The BraTS brain tumor segmentation challenge dataset contains approximately how many MRI volumes?",
            options: ["~200 volumes", "~2,000 volumes", "~50,000 volumes", "~500,000 volumes"],
            correctIndex: 1,
            explanation: "BraTS contains roughly 2,000 MRI volumes — and this is considered one of the most important brain tumor datasets! It highlights how scarce labeled volumetric data truly is."
          },
          {
            type: "text",
            subtitle: "Data Augmentation to the Rescue",
            content: `When you can't get more real data, you can create synthetic variations:

**Traditional Augmentation:**

• Rotation, flipping, scaling, cropping
• Brightness/contrast adjustments
• Elastic deformations (simulating tissue deformation)
• These simple tricks can effectively multiply dataset size 5-10x

**Advanced: GANs for Synthetic Data**

• **Generative Adversarial Networks (GANs)** can generate entirely new, realistic medical images
• A GAN has two networks: a Generator (creates fake images) and a Discriminator (tries to tell real from fake)
• They train adversarially until the Generator produces images indistinguishable from real ones
• Studies have shown GANs trained on as few as **1,000-5,000 real images** can generate useful synthetic training data`
          },
          {
            type: "question",
            id: "q3",
            question: "Some GAN models for medical imaging have been successfully trained on as few as how many real images?",
            options: ["5-10 images", "1,000-5,000 images", "1 million images", "10 million images"],
            correctIndex: 1,
            explanation: "Remarkably, GANs can learn to generate useful synthetic medical images from relatively small datasets of 1,000-5,000 real images — though more data always improves quality."
          },
          {
            type: "text",
            subtitle: "Federated Learning & Privacy-Preserving AI",
            content: `New approaches to work around data scarcity without centralizing data:

**Federated Learning:**

• Instead of sending data to one place, send the model to each hospital
• Each hospital trains the model locally on its own data
• Only model updates (not patient data) are shared and aggregated
• Hospitals keep full control of their data — HIPAA compliant

**Synthetic Data Generation:**

• GANs and diffusion models create realistic but non-real patient images
• No privacy concerns — the patients don't exist
• Can balance datasets (generate more rare disease examples)

**The takeaway:** The future of medical AI isn't just about getting more data — it's about smarter ways to learn from limited, private data.`
          },
          {
            type: "question",
            id: "q4",
            question: "What is the key advantage of federated learning for medical imaging?",
            options: [
              "It makes imaging equipment cheaper",
              "Models train locally at each hospital — patient data never leaves the institution",
              "It requires no computational resources",
              "It works only with unlabeled data"
            ],
            correctIndex: 1,
            explanation: "Federated learning keeps patient data at each hospital while still enabling collaborative model training — solving both the data scarcity and privacy challenges simultaneously."
          },
          {
            type: "question",
            id: "q5",
            question: "Why are synthetically generated medical images (from GANs) valuable for training AI models?",
            options: [
              "They are cheaper to annotate than real images",
              "They expand training data without privacy concerns since the patients are fictional",
              "They are always more accurate than real images",
              "They don't require any real images to generate"
            ],
            correctIndex: 1,
            explanation: "GAN-generated images create entirely fictional patients, so there are no privacy issues. They can augment small datasets and help balance underrepresented conditions — though they still need some real data to learn from."
          }
        ]
      }
    ]
  }
};

export const BADGES = {
  modalities_perfect: { name: "Imaging Expert", icon: "🔬", description: "Got all questions right in Medical Image Modalities" },
  robotics_perfect: { name: "Robo-Surgeon", icon: "🤖", description: "Got all questions right in ML in Surgical Robotics" },
  classification_perfect: { name: "Algorithm Ace", icon: "🧠", description: "Got all questions right in ML Classification & Segmentation" },
  datasets_perfect: { name: "Data Detective", icon: "🔍", description: "Got all questions right in Medical Image Datasets" },
  all_complete: { name: "Medical Imaging Master", icon: "🏆", description: "Completed all 4 learning modules" }
};