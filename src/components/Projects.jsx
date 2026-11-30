const projects = [
    {
        name: 'Operating System Kernel',
        desc: 'Raspberry Pi Linux Kernel based operating system',
        url: 'https://github.com/deaconsham/raspberry-pi-os'
    },
    {
        name: 'FPGA Robot Arm Controller',
        desc: 'Verilog state machine for 2D arm motion controller',
        url: 'https://github.com/deaconsham/ece124-digital-circuits/tree/main/Lab4'
    },
    {
        name: 'RL Bobble League Agent',
        desc: 'RL model for a turn-based soccer game',
        url: 'https://github.com/DeaconSham/RL-Bobble-League-Agent'
    },
    {
        name: 'HUME: Belief-Revision Engine',
        desc: 'Won the CORTEX track at Hack the 6ix \'26',
        url: 'https://devpost.com/software/the-industry-standard'
    },
    {
        name: 'Badminton Matchmaking',
        desc: 'Skill-based matchmaking for a badminton club',
        url: 'https://github.com/deaconsham/badminton-skill-based-matchmaking'
    },
    {
        name: 'Delirium Risk Monitoring Wearable',
        desc: 'STM32 wearable for patient vital monitoring',
        url: 'https://github.com/DeaconSham/Delirium-Prevention-Wearable',
    },
    {
        name: 'BENTOgelion',
        desc: 'A survival rover for MakeUofT \'26',
        url: 'https://devpost.com/software/bentogelion',
    },
    {
        name: 'Neutron Spallation for Plant Imaging',
        desc: 'CERN competition proposal for imaging roots',
        url: 'https://drive.google.com/file/d/1_hZcXXUuiEEpk5c30tf_nx93MtQ0l20w/view',
    },
    {
        name: 'Optical Rotation Polarimeter',
        desc: 'Laser polarimeter for sucrose solutions',
        url: 'https://drive.google.com/file/d/1NBZx34pf4z2Zml0IkhP32ywyQnhFJXy2/view',
    },
    {
        name: 'Particle Detection for Medical Imaging',
        desc: 'Top 10% CERN competition proposal',
        url: 'https://drive.google.com/file/d/18i8jgXv7321wLO_pFvskjW6e5mcL3_Rw/view?usp=sharing',
    }
]

function Projects() {
    return (
        <section id="projects" className="section projects-section">
            <h2 className="section-label">
                PROJECTS
                <span className="ttc-badge" style={{ backgroundColor: '#b933ad' }}>4</span>
            </h2>
            <ul className="project-list">
                {projects.map((project) => (
                    <li key={project.name} className="project-item">
                        {project.url ? (
                            <a href={project.url} target="_blank" rel="noopener noreferrer">
                                {project.name}
                            </a>
                        ) : (
                            <span style={{ fontWeight: 500 }}>{project.name}</span>
                        )}
                        <span className="project-desc">{project.desc}</span>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Projects